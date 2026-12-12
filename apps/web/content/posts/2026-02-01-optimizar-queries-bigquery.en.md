---
title: "How We Cut a BigQuery Query from 2 Minutes to 4.8 Seconds"
excerpt: "A step-by-step breakdown of five real-world BigQuery optimizations that took a 500-runs-per-day query from 340 GB scanned to just 8 GB, saving nearly $25,000 a month."
---

Two years ago, we had a BigQuery query that took **2 minutes and 10 seconds** to run. It processed 180 million rows and scanned 340 GB of data per execution. It ran 500 times a day. The math was devastating.

Today that same query takes **4.8 seconds** and scans 8 GB. Here's exactly how we did it.

## The original problem

The query calculated seller performance metrics for the analytics team. The original SQL looked like this:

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

Simple, right? The problem was in the details.

## Mistake #1: Not using partitioning

`orders_raw` held **12 years of data** — roughly 15 billion rows. The `WHERE DATE(created_at)` clause wasn't using the table's partition because it applied a function on top of the partitioned column.

**Fix**: Replace `DATE(created_at)` with `created_at`:

```sql
WHERE created_at >= '2025-01-01'
  AND created_at < '2026-01-01'
```

This cut the data scanned from 340 GB to 120 GB in a single change. Savings: 65% of the cost from that one line alone.

## Mistake #2: `COUNT(DISTINCT)` without pre-aggregation

`COUNT(DISTINCT buyer_id)` over 180 million rows is extremely expensive in BigQuery. BigQuery has to build a massive hash map for every seller.

**Fix**: Pre-aggregate in a subquery:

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

## Mistake #3: Clustering not configured

The table was partitioned by date but had no **clustering**. We recreated the table with clustering:

```sql
CREATE TABLE orders_raw_v2
PARTITION BY DATE(created_at)
CLUSTER BY country_id, seller_id
AS SELECT * FROM orders_raw;
```

With clustering on `country_id`, queries filtering by Argentina automatically started scanning 40% less data.

## Mistake #4: Not materializing intermediate results

**Fix**: Create a materialized table that refreshes once a day:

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

The 500 daily runs now queried `seller_daily_metrics` (8 GB) instead of `orders_raw` (340 GB). The savings were on the order of **$15,000 USD per month** on that table alone.

## Mistake #5: Over-projecting

Several pipelines were doing `SELECT *` when they only needed 5-6 columns out of a 40-column table.

**Fix**: Explicitly list the columns you actually need.

## Final result

| Metric | Before | After | Improvement |
|---------|-------|---------|--------|
| Duration | 2m 10s | 4.8s | **27x faster** |
| Data scanned | 340 GB | 8 GB | **97.6% reduction** |
| Cost per run | ~$1.70 | ~$0.04 | **97% less cost** |
| Monthly cost (500 runs/day) | ~$25,500 | ~$600 | **$24,900 saved** |

## The process for finding these optimizations

1. **Identify the most expensive query** using BigQuery's Query History
2. **Analyze the execution plan** in BigQuery's "Execution Details"
3. **Measure before optimizing** — always with `EXPLAIN` or the bytes preview
4. **Incremental changes** — don't make 5 optimizations at once
5. **Document** — keep a record of what changed and why

---

Query optimization isn't magic — it's methodology. The $24,900 monthly savings paid back the time invested within days.
