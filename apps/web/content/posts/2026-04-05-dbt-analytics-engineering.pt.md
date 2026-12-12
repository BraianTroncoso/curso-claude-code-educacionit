---
title: "dbt e Analytics Engineering: Uma Avaliação Honesta Depois de Dois Anos"
excerpt: "O dbt (data build tool) transformou a forma como os times de dados escrevem SQL. Depois de dois anos rodando em produção, aqui vai um resumo honesto do que funciona e do que não funciona."
---

O dbt (data build tool) transformou a forma como os times de dados escrevem SQL. Dois anos depois de adotá-lo em produção, aqui vai a análise honesta do que funciona e do que não funciona.

## Por que dbt?

Antes do dbt, nosso SQL de transformação era um caos:
- Scripts SQL espalhados em pastas sem organização
- Nenhum teste para validar os dados
- Nenhuma documentação sobre o que cada query faz
- Dependências entre queries gerenciadas manualmente

O dbt resolve isso com uma abordagem de engenharia de software aplicada ao SQL.

## A estrutura básica

```
analytics/
├── dbt_project.yml
├── models/
│   ├── staging/           # Cleaned raw data
│   │   ├── stg_orders.sql
│   │   └── stg_sellers.sql
│   ├── intermediate/      # Joins and transformations
│   │   └── int_seller_orders.sql
│   └── marts/             # Final tables for BI
│       └── mart_seller_metrics.sql
├── tests/
└── macros/
```

## Models com referências

```sql
-- models/staging/stg_orders.sql
-- Limpia datos crudos de la tabla orders

SELECT
  order_id,
  TRIM(seller_id) as seller_id,
  CAST(gmv AS NUMERIC) as gmv,
  PARSE_TIMESTAMP("%Y-%m-%d %H:%M:%S", created_at) as created_at,
  LOWER(status) as status
FROM {{ source("raw", "orders") }}
WHERE order_id IS NOT NULL
  AND gmv > 0

-- models/marts/mart_seller_metrics.sql
-- Métricas diarias por seller

WITH orders AS (
  SELECT * FROM {{ ref("stg_orders") }}
),
sellers AS (
  SELECT * FROM {{ ref("stg_sellers") }}
)
SELECT
  DATE(o.created_at) as metric_date,
  s.seller_id,
  s.country,
  COUNT(*) as total_orders,
  SUM(o.gmv) as total_gmv,
  AVG(o.gmv) as avg_gmv
FROM orders o
JOIN sellers s USING (seller_id)
WHERE o.status = "completed"
GROUP BY 1, 2, 3
```

## Tests: a killer feature

```yaml
# models/staging/schema.yml
version: 2

models:
  - name: stg_orders
    columns:
      - name: order_id
        tests:
          - unique
          - not_null
      - name: gmv
        tests:
          - not_null
          - dbt_utils.accepted_range:
              min_value: 0
              max_value: 1000000
      - name: status
        tests:
          - accepted_values:
              values: ["pending", "completed", "cancelled"]
```

```bash
# Correr todos los tests
dbt test

# Output
Found 24 models, 89 tests
Completed successfully. Pass: 89, Warn: 0, Error: 0, Skip: 0
```

## Materializations

```sql
-- Table: reconstruye la tabla completa cada run
{{ config(materialized="table") }}

-- View: no almacena datos, solo la query
{{ config(materialized="view") }}

-- Incremental: solo procesa registros nuevos
{{ config(
    materialized="incremental",
    unique_key="order_id",
    partition_by={"field": "created_at", "data_type": "timestamp"}
) }}

SELECT * FROM {{ source("raw", "orders") }}
{% if is_incremental() %}
  WHERE created_at > (SELECT MAX(created_at) FROM {{ this }})
{% endif %}
```

## O que não funciona bem

1. **Debugging é difícil**: quando um model falha, o erro às vezes está vários passos upstream
2. **Não serve para lógica complexa**: dbt é SQL. Se você precisa de Python, as coisas se complicam (os dbt Python models existem, mas são limitados)
3. **Tempo de compilação**: com 300+ models, o `dbt compile` demora. Os pipelines de CI/CD ficam lentos

## Veredito

O dbt é quase obrigatório para times de analytics com 3+ pessoas. O valor está nos testes e na documentação automática. A curva de aprendizado é de 1-2 semanas para quem já tem SQL sólido.
