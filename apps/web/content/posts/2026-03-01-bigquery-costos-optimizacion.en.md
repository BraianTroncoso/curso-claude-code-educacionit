---
title: "BigQuery Cost Optimization: A Practical Framework"
excerpt: "BigQuery bills for bytes scanned, not execution time, so a single badly written query can cost more than a month of development. Here's the framework I use to keep costs under control across teams of 20+ analysts."
---

BigQuery bills for bytes scanned, not execution time. That means a single badly written query can cost more than an entire month of development. Here's the framework I use to keep costs under control in teams of 20+ analysts.

## Understanding BigQuery's cost model

BigQuery has two pricing models:

1. **On-demand**: $5-6.25 USD per TB scanned (depending on region)
2. **Slot reservations**: Fixed price for compute capacity

Most mid-sized teams use on-demand. The problem: 1 TB scanned = $6.25. A 5 TB table queried 100 times a day = $3,125/day with no optimization.

## The 5 levers for cost reduction

### 1. Effective partitioning

```sql
-- Unpartitioned table: scans EVERYTHING
SELECT * FROM events WHERE DATE(created_at) = '2026-01-15';

-- Table partitioned by created_at:
-- Scans only the 2026-01-15 partition
CREATE TABLE events_partitioned
PARTITION BY DATE(created_at)
AS SELECT * FROM events;

-- Now this query scans 1/365 of the data (or less)
SELECT * FROM events_partitioned WHERE DATE(created_at) = '2026-01-15';
```

**Typical reduction**: 80-95% on tables with many historical periods.

### 2. Clustering for frequent filters

Clustering physically sorts data within each partition:

```sql
CREATE TABLE events_optimized
PARTITION BY DATE(created_at)
CLUSTER BY country_id, seller_id, event_type
AS SELECT * FROM events;

-- This query now scans a minimal fraction of the partition
SELECT seller_id, COUNT(*) as events
FROM events_optimized
WHERE DATE(created_at) = '2026-01-15'
  AND country_id = 'ARG'
  AND event_type = 'purchase'
GROUP BY seller_id;
```

**When to use it**: When frequent queries filter on the same 2-4 columns.

### 3. Materialized tables for repetitive queries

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

BigQuery automatically updates materialized views when the source data changes (with some limitations). For reports queried hundreds of times a day, this can save 99% of the cost.

### 4. Selective projection

```sql
-- Bad: scans every column of a 40-column table
SELECT * FROM orders WHERE seller_id = 12345;

-- Good: scans only the columns you need
SELECT order_id, status, gmv, created_at
FROM orders
WHERE seller_id = 12345;
```

**Impact**: In BigQuery's columnar storage, `SELECT *` scans 40 columns. `SELECT 4 columns` scans only those 4. If the other 36 columns are heavy (long strings, arrays), the savings can be 70%+.

### 5. Using BI Engine for dashboards

For dashboards that analysts query constantly, BigQuery BI Engine creates an in-memory cache:

```
BigQuery BI Engine:
- Price: ~$37/GB of reserved capacity per month
- Speed: queries in milliseconds instead of seconds
- Cost per query: $0 (no bytes scanned)
```

For a dashboard queried 10,000 times a day over a 100 GB table, BI Engine can be 10-50x cheaper than on-demand.

## Cost governance across teams

The real problem isn't a single expensive query — it's 20 analysts running queries with no cost awareness.

### Setting up cost alerts

```python
# Script to detect expensive queries via the BigQuery Jobs API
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

### Custom per-user quotas

```sql
-- In BigQuery, set custom quotas via API
-- Limit to 1 TB per day per user:
gcloud alpha bigquery quotas update \
  --project=my-project \
  --metric=bigquery.googleapis.com/quota/query/usage \
  --user=analyst@company.com \
  --limit=1000000000000  # 1 TB in bytes
```

### Real-time cost dashboard

```sql
-- BigQuery view to monitor today's costs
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

## The real result

After implementing these 5 levers on our team:

- **Monthly cost before**: ~$45,000 USD
- **Monthly cost after**: ~$8,200 USD
- **Savings**: $36,800 USD/month (82% reduction)

The most impactful change was partitioning + clustering the 3 most-queried tables. That single adjustment cut costs by 60% on its own.
