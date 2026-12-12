---
title: "dbt and Analytics Engineering: An Honest Review After Two Years"
excerpt: "dbt (data build tool) transformed how data teams write SQL. After two years running it in production, here's an honest breakdown of what works and what doesn't."
---

dbt (data build tool) transformed how data teams write SQL. Two years after adopting it in production, here's an honest analysis of what works and what doesn't.

## Why dbt?

Before dbt, our transformation SQL was a mess:
- SQL scripts scattered across disorganized folders
- No tests to validate the data
- No documentation on what each query does
- Dependencies between queries managed manually

dbt solves this with a software engineering approach applied to SQL.

## The basic structure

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

## Models with references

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

## Tests: the killer feature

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

## What doesn't work well

1. **Debugging is hard**: When a model fails, the error is sometimes several steps upstream
2. **It's not for complex logic**: dbt is SQL. If you need Python, it gets complicated (dbt Python models exist but are limited)
3. **Compile time**: With 300+ models, `dbt compile` takes a while. CI/CD pipelines feel slow

## Verdict

dbt is nearly mandatory for analytics teams of 3+ people. The value is in the tests and the automatic documentation. The learning curve is 1-2 weeks for someone with solid SQL skills.
