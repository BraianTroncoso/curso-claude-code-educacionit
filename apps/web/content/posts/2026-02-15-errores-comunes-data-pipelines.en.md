---
title: "7 Common Mistakes in Production Data Pipelines (and How to Avoid Them)"
excerpt: "After reviewing hundreds of production data pipelines, the same design mistakes keep showing up at scale. Here are the 7 most frequent ones and how to fix them."
---

After reviewing hundreds of data pipelines in production, the same mistakes keep showing up over and over. They're not coding errors — they're design errors that become critical at scale. Here are the 7 most frequent ones and how to avoid them.

## 1. Not handling idempotency

The most common and most costly mistake. An idempotent pipeline can run multiple times with the same result. Without idempotency, a retry after a network failure duplicates data.

**Bad:**
```python
def load_orders(orders: list[dict]):
    conn.execute("INSERT INTO orders VALUES (%s)", orders)
```

**Good:**
```python
def load_orders(orders: list[dict]):
    conn.execute("""
        INSERT INTO orders VALUES (%s)
        ON CONFLICT (order_id) DO UPDATE SET
          status = EXCLUDED.status,
          updated_at = EXCLUDED.updated_at
    """, orders)
```

In BigQuery, use `MERGE` instead of `INSERT`. In Spark, use `DataFrame.write.mode("overwrite")` on specific partitions.

## 2. Processing everything in memory

```python
# Pipeline that fails with 10M records
def process_all():
    df = pd.read_sql("SELECT * FROM events", conn)  # OOM in prod
    return df.groupby('user_id')['revenue'].sum()
```

**Fix**: Chunking with generators:

```python
def process_chunked(chunk_size: int = 100_000):
    query = "SELECT * FROM events"
    
    for chunk in pd.read_sql(query, conn, chunksize=chunk_size):
        yield chunk.groupby('user_id')['revenue'].sum()

result = pd.concat(process_chunked()).groupby(level=0).sum()
```

## 3. Ignoring time zones

The sneakiest bug of all. Data arrives in UTC, gets processed in Buenos Aires (UTC-3), and "daily sales" reports end up wrong for the overnight hours.

```python
from datetime import datetime, timezone
import pytz

# Bad - datetime without timezone
created_at = datetime.now()

# Good - always UTC internally
created_at = datetime.now(timezone.utc)

# For displaying to the end user
bsas_tz = pytz.timezone('America/Argentina/Buenos_Aires')
created_at_local = created_at.astimezone(bsas_tz)
```

**Golden rule**: Always store in UTC. Convert only in the presentation layer.

## 4. Not versioning schemas

Data schemas change. Without versioning, a new field from the source can break every downstream consumer of the pipeline.

```python
# Using Pydantic for schema validation
from pydantic import BaseModel, validator
from typing import Optional
from datetime import datetime

class OrderEvent(BaseModel):
    order_id: str
    seller_id: int
    buyer_id: int
    gmv: float
    currency: str = "ARS"
    created_at: datetime
    # New field - Optional with default for backward compatibility
    payment_method: Optional[str] = None
    
    @validator('gmv')
    def gmv_must_be_positive(cls, v):
        if v < 0:
            raise ValueError('GMV cannot be negative')
        return v

# If the field is required, bump the schema's major version
```

## 5. Insufficient logs for debugging

When a pipeline fails in production at 3am, logs are all you have.

```python
import logging
import time
from functools import wraps

logger = logging.getLogger(__name__)

def log_execution(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.time()
        logger.info(f"Starting {func.__name__}", extra={
            'function': func.__name__,
            'args_count': len(args),
        })
        try:
            result = func(*args, **kwargs)
            elapsed = time.time() - start
            logger.info(f"Completed {func.__name__}", extra={
                'function': func.__name__,
                'elapsed_seconds': round(elapsed, 2),
                'records_processed': len(result) if hasattr(result, '__len__') else 'N/A',
            })
            return result
        except Exception as e:
            logger.error(f"Failed {func.__name__}: {e}", extra={
                'function': func.__name__,
                'error_type': type(e).__name__,
            }, exc_info=True)
            raise
    return wrapper
```

## 6. No circuit breakers for external APIs

A pipeline that calls an external API without retry logic and backoff can trigger cascading failures.

```python
import time
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

def create_robust_session() -> requests.Session:
    session = requests.Session()
    
    retry_strategy = Retry(
        total=3,
        backoff_factor=2,  # 2s, 4s, 8s between attempts
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET", "POST"],
    )
    
    adapter = HTTPAdapter(max_retries=retry_strategy)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    
    return session
```

## 7. Mixing transformation with loading

The ELT pattern (Extract, Load, Transform) in BigQuery is more robust than ETL (Extract, Transform, Load) because:
- Raw data is always available to reprocess
- Transformations can change without re-extracting
- Debugging is simpler

```python
# Bad: classic ETL
def etl_pipeline():
    raw = extract_from_source()
    transformed = complex_transform(raw)  # If it fails, you lost the raw data
    load_to_warehouse(transformed)

# Good: ELT
def elt_pipeline():
    raw = extract_from_source()
    load_raw(raw)                          # Load raw data first
    run_dbt_transformations()              # Transform with dbt/SQL
```

---

These 7 mistakes aren't theory — I've seen them in production code from teams with years of experience. The difference between an amateur pipeline and a professional one is in these details.
