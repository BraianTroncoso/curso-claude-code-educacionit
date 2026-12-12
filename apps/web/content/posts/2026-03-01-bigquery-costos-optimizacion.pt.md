---
title: "Otimização de custos no BigQuery: um framework prático"
excerpt: "O BigQuery cobra pelos bytes escaneados, não pelo tempo de execução, então uma única query mal escrita pode custar mais do que um mês inteiro de desenvolvimento. Este é o framework que uso para manter os custos sob controle em equipes com mais de 20 analistas."
---

O BigQuery cobra pelos bytes escaneados, não pelo tempo de execução. Isso significa que uma única query mal escrita pode custar mais do que um mês inteiro de desenvolvimento. Aqui está o framework que uso para manter os custos sob controle em equipes com mais de 20 analistas.

## Entendendo o modelo de custos do BigQuery

O BigQuery tem dois modelos de precificação:

1. **On-demand**: US$ 5-6,25 por TB escaneado (conforme a região)
2. **Reservas de slots**: preço fixo por capacidade de compute

A maioria das equipes médias usa o on-demand. O problema: 1 TB escaneado = US$ 6,25. Uma tabela de 5 TB consultada 100 vezes por dia = US$ 3.125/dia sem otimização.

## As 5 alavancas de redução de custos

### 1. Particionamento eficiente

```sql
-- Tabela sem particionamento: escaneia TUDO
SELECT * FROM events WHERE DATE(created_at) = '2026-01-15';

-- Tabela particionada por created_at:
-- Escaneia apenas a partição de 2026-01-15
CREATE TABLE events_partitioned
PARTITION BY DATE(created_at)
AS SELECT * FROM events;

-- Agora esta query escaneia 1/365 dos dados (ou menos)
SELECT * FROM events_partitioned WHERE DATE(created_at) = '2026-01-15';
```

**Redução típica**: 80-95% em tabelas com muitos períodos históricos.

### 2. Clustering para filtros frequentes

O clustering ordena fisicamente os dados dentro de cada partição:

```sql
CREATE TABLE events_optimized
PARTITION BY DATE(created_at)
CLUSTER BY country_id, seller_id, event_type
AS SELECT * FROM events;

-- Esta query agora escaneia uma fração mínima da partição
SELECT seller_id, COUNT(*) as events
FROM events_optimized
WHERE DATE(created_at) = '2026-01-15'
  AND country_id = 'ARG'
  AND event_type = 'purchase'
GROUP BY seller_id;
```

**Quando usar**: quando as queries frequentes filtram pelas mesmas 2-4 colunas.

### 3. Tabelas materializadas para queries repetitivas

```sql
CREATE MATERIALIZED VIEW seller_daily_summary AS
SELECT
  DATE(created_at) as metric_date,
  country_id,
  seller_id,
  COUNT(*) as total_events,
  COUNTIF(event_type = 'purchase') as purchases,
  SUM(gmv) as total_gmv
FROM events_partitioned
WHERE created_at >= DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY)
GROUP BY 1, 2, 3;
```

O BigQuery atualiza as materialized views automaticamente quando os dados de origem mudam (com algumas limitações). Para relatórios consultados centenas de vezes por dia, isso pode economizar 99% do custo.

### 4. Projeção seletiva

```sql
-- Ruim: escaneia todas as colunas de uma tabela com 40 colunas
SELECT * FROM orders WHERE seller_id = 12345;

-- Bom: escaneia apenas as colunas necessárias
SELECT order_id, status, gmv, created_at
FROM orders
WHERE seller_id = 12345;
```

**Impacto**: no armazenamento columnar do BigQuery, `SELECT *` escaneia 40 colunas. `SELECT 4 colunas` escaneia apenas essas 4. Se as outras 36 colunas forem pesadas (strings longas, arrays), a economia pode chegar a 70%+.

### 5. Usar o BI Engine para dashboards

Para dashboards que os analistas consultam constantemente, o BigQuery BI Engine cria um cache in-memory:

```
BigQuery BI Engine:
- Preço: ~US$ 37/GB de capacidade reservada por mês
- Velocidade: queries em milissegundos em vez de segundos
- Custo por query: US$ 0 (não escaneia bytes)
```

Para um dashboard consultado 10.000 vezes por dia sobre uma tabela de 100 GB, o BI Engine pode ser 10-50x mais barato que o on-demand.

## Governança de custos em equipes

O problema real não é uma única query cara — são 20 analistas rodando queries sem consciência do custo.

### Configurando alertas de custo

```python
# Script para detectar queries caras via BigQuery Jobs API
from google.cloud import bigquery
from datetime import datetime, timedelta

def get_expensive_queries(project_id: str, threshold_gb: float = 100) -> list:
    client = bigquery.Client(project=project_id)
    
    yesterday = (datetime.utcnow() - timedelta(days=1)).strftime('%Y-%m-%d')
    
    query = f"""
    SELECT
      job_id,
      user_email,
      ROUND(total_bytes_processed / POW(1024, 3), 2) as gb_processed,
      ROUND(total_bytes_processed / POW(1024, 4) * 6.25, 2) as cost_usd,
      query
    FROM `region-us`.INFORMATION_SCHEMA.JOBS
    WHERE creation_time >= '{yesterday}'
      AND total_bytes_processed > {threshold_gb * 1024**3}
    ORDER BY total_bytes_processed DESC
    LIMIT 20
    """
    
    results = client.query(query).result()
    return [dict(row) for row in results]
```

### Quotas customizadas por usuário

```sql
-- No BigQuery, configure quotas customizadas via API
-- Limitar a 1 TB por dia por usuário:
gcloud alpha bigquery quotas update \
  --project=my-project \
  --metric=bigquery.googleapis.com/quota/query/usage \
  --user=analyst@company.com \
  --limit=1000000000000  # 1 TB em bytes
```

### Dashboard de custos em tempo real

```sql
-- View no BigQuery para monitorar os custos do dia
CREATE OR REPLACE VIEW cost_monitoring AS
SELECT
  DATE(creation_time) as query_date,
  user_email,
  COUNT(*) as query_count,
  SUM(total_bytes_processed) / POW(1024, 4) as total_tb,
  ROUND(SUM(total_bytes_processed) / POW(1024, 4) * 6.25, 2) as estimated_cost_usd
FROM `region-us`.INFORMATION_SCHEMA.JOBS
WHERE creation_time >= DATE_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
  AND job_type = 'QUERY'
  AND state = 'DONE'
GROUP BY 1, 2
ORDER BY estimated_cost_usd DESC;
```

## O resultado real

Ao implementar essas 5 alavancas em nossa equipe:

- **Custo mensal antes**: ~US$ 45.000
- **Custo mensal depois**: ~US$ 8.200
- **Economia**: US$ 36.800/mês (82% de redução)

A mudança de maior impacto foi o particionamento + clustering das 3 tabelas mais consultadas. Esse único ajuste reduziu o custo em 60%.
