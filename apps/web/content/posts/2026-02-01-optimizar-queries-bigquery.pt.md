---
title: "Como Reduzimos uma Query do BigQuery de 2 Minutos para 4.8 Segundos"
excerpt: "Um passo a passo de cinco otimizações reais no BigQuery que levaram uma query executada 500 vezes por dia de 340 GB escaneados para apenas 8 GB, economizando quase US$ 25.000 por mês."
---

Há dois anos, tínhamos uma query no BigQuery que demorava **2 minutos e 10 segundos** para executar. Ela processava 180 milhões de linhas e consumia 340 GB de dados escaneados por execução. Era executada 500 vezes por dia. A matemática era devastadora.

Hoje essa mesma query demora **4.8 segundos** e escaneia 8 GB. Aqui conto exatamente como fizemos.

## O problema original

A query calculava métricas de performance de vendedores para o time de analytics. O SQL original era assim:

```sql
SELECT
  seller_id,
  COUNT(*) as total_orders,
  SUM(gmv) as total_gmv,
  AVG(delivery_time) as avg_delivery,
  COUNT(DISTINCT buyer_id) as unique_buyers
FROM orders_raw
WHERE DATE(created_at) BETWEEN '2025-01-01' AND '2025-12-31'
GROUP BY seller_id
ORDER BY total_gmv DESC
```

Simples, não? O problema estava nos detalhes.

## Erro #1: Não usar particionamento

`orders_raw` tinha **12 anos de dados** — aproximadamente 15 trilhões de linhas. A cláusula `WHERE DATE(created_at)` não usava a partição da tabela porque aplicava uma função sobre a coluna particionada.

**Correção**: Trocar `DATE(created_at)` por `created_at`:

```sql
WHERE created_at >= '2025-01-01'
  AND created_at < '2026-01-01'
```

Isso reduziu os dados escaneados de 340 GB para 120 GB de uma só vez. Economia: 65% do custo apenas com essa linha.

## Erro #2: `COUNT(DISTINCT)` sem pré-agregação

O `COUNT(DISTINCT buyer_id)` sobre 180 milhões de linhas é extremamente custoso no BigQuery. O BigQuery precisa construir um mapa de hash gigante para cada vendedor.

**Correção**: Pré-agregar em uma subquery:

```sql
WITH buyer_counts AS (
  SELECT
    seller_id,
    COUNT(DISTINCT buyer_id) as unique_buyers
  FROM orders_raw
  WHERE created_at >= '2025-01-01'
    AND created_at < '2026-01-01'
  GROUP BY seller_id
),
order_metrics AS (
  SELECT
    seller_id,
    COUNT(*) as total_orders,
    SUM(gmv) as total_gmv,
    AVG(delivery_time) as avg_delivery
  FROM orders_raw
  WHERE created_at >= '2025-01-01'
    AND created_at < '2026-01-01'
  GROUP BY seller_id
)
SELECT
  om.*,
  bc.unique_buyers
FROM order_metrics om
LEFT JOIN buyer_counts bc USING (seller_id)
ORDER BY total_gmv DESC
```

## Erro #3: Clustering não configurado

A tabela tinha particionamento por data, mas não tinha **clustering**. Recriamos a tabela com clustering:

```sql
CREATE TABLE orders_raw_v2
PARTITION BY DATE(created_at)
CLUSTER BY country_id, seller_id
AS SELECT * FROM orders_raw;
```

Com clustering por `country_id`, as queries que filtravam por Argentina passaram a escanear 40% menos dados automaticamente.

## Erro #4: Não materializar resultados intermediários

**Correção**: Criar uma tabela materializada que era atualizada uma vez por dia:

```sql
CREATE OR REPLACE TABLE seller_daily_metrics
PARTITION BY metric_date
CLUSTER BY seller_id
AS (
  SELECT
    DATE(created_at) as metric_date,
    seller_id,
    country_id,
    COUNT(*) as total_orders,
    SUM(gmv) as total_gmv,
    AVG(delivery_time) as avg_delivery,
    COUNT(DISTINCT buyer_id) as unique_buyers
  FROM orders_raw
  WHERE created_at >= DATE_SUB(CURRENT_DATE(), INTERVAL 400 DAY)
  GROUP BY 1, 2, 3
);
```

As 500 execuções diárias passaram a consultar `seller_daily_metrics` (8 GB) em vez de `orders_raw` (340 GB). A economia foi da ordem de **US$ 15.000 por mês** só nessa tabela.

## Erro #5: Projeção excessiva

Vários pipelines faziam `SELECT *` quando só precisavam de 5-6 colunas de uma tabela com 40 colunas.

**Correção**: Listar explicitamente as colunas necessárias.

## Resultado final

| Métrica | Antes | Depois | Melhoria |
|---------|-------|---------|--------|
| Duração | 2m 10s | 4.8s | **27x mais rápido** |
| Dados escaneados | 340 GB | 8 GB | **97.6% de redução** |
| Custo por execução | ~US$ 1,70 | ~US$ 0,04 | **97% menos custo** |
| Custo mensal (500 execuções/dia) | ~US$ 25.500 | ~US$ 600 | **US$ 24.900 economizados** |

## O processo para encontrar essas otimizações

1. **Identificar a query mais custosa** com o Query History do BigQuery
2. **Analisar o execution plan** no BigQuery usando "Execution Details"
3. **Medir antes de otimizar** — sempre com `EXPLAIN` ou o preview de bytes
4. **Mudanças incrementais** — não fazer 5 otimizações de uma vez
5. **Documentar** — criar um registro do que foi alterado e por quê

---

A otimização de queries não é mágica — é metodologia. A economia de US$ 24.900 por mês pagou em dias o tempo investido.
