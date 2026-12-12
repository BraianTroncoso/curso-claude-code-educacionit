---
title: "Pandas vs. Polars: Real-World Performance Benchmarks"
excerpt: "Real benchmarks comparing Pandas and Polars on production-sized datasets: groupby/aggregation, filters, joins, and memory usage."
---

Polars claims to be 10-100x faster than Pandas. I ran real benchmarks with datasets the size we process in production. The results are interesting.

## Benchmark setup

Dataset: 50 million rows, 12 columns (similar to our events table).

```python
import pandas as pd
import polars as pl
import time

# Generamos datos de prueba
n_rows = 50_000_000
df_pandas = pd.DataFrame({
    "user_id": np.random.randint(1, 1_000_000, n_rows),
    "event_type": np.random.choice(["view", "click", "purchase"], n_rows),
    "gmv": np.random.exponential(500, n_rows),
    "created_at": pd.date_range("2025-01-01", periods=n_rows, freq="s"),
    "country": np.random.choice(["AR", "BR", "MX", "CO", "CL"], n_rows),
})

df_polars = pl.from_pandas(df_pandas)
```

## Benchmark 1: GroupBy + Aggregation

```python
# Pandas
start = time.time()
result_pandas = df_pandas.groupby(["country", "event_type"]).agg(
    total_gmv=("gmv", "sum"),
    count=("user_id", "count"),
    unique_users=("user_id", "nunique")
).reset_index()
pandas_time = time.time() - start

# Polars
start = time.time()
result_polars = df_polars.group_by(["country", "event_type"]).agg([
    pl.col("gmv").sum().alias("total_gmv"),
    pl.col("user_id").count().alias("count"),
    pl.col("user_id").n_unique().alias("unique_users"),
])
polars_time = time.time() - start

print(f"Pandas: {pandas_time:.2f}s")   # 18.4s
print(f"Polars: {polars_time:.2f}s")   # 1.8s
print(f"Speedup: {pandas_time/polars_time:.1f}x")  # 10.2x
```

## Benchmark 2: Filters + Joins

```python
# Pandas
start = time.time()
filtered = df_pandas[
    (df_pandas["event_type"] == "purchase") &
    (df_pandas["gmv"] > 100) &
    (df_pandas["country"].isin(["AR", "BR"]))
]
merged = filtered.merge(sellers_pandas, on="user_id", how="left")
result = merged.groupby("country")["gmv"].mean()
pandas_time = time.time() - start

# Polars - lazy evaluation
start = time.time()
result = (
    df_polars.lazy()
    .filter(
        (pl.col("event_type") == "purchase") &
        (pl.col("gmv") > 100) &
        (pl.col("country").is_in(["AR", "BR"]))
    )
    .join(sellers_polars.lazy(), on="user_id", how="left")
    .group_by("country")
    .agg(pl.col("gmv").mean())
    .collect()
)
polars_time = time.time() - start

# Pandas: 24.1s | Polars: 2.3s | Speedup: 10.5x
```

## Memory usage

| Dataset | Pandas | Polars | Savings |
|---------|--------|--------|---------|
| 50M rows | 4.8 GB | 1.9 GB | 60% |
| 100M rows | 9.6 GB | 3.7 GB | 61% |

Polars uses memory more efficiently thanks to the Arrow columnar format.

## When Pandas is still better

1. **Ecosystem**: scikit-learn, matplotlib, seaborn — they all speak Pandas natively
2. **Complex string operations**: Pandas has richer string operations
3. **Small data** (< 1M rows): the difference doesn't matter
4. **Interoperability**: easier to integrate with existing code

## When to use Polars

1. Datasets > 5M rows where speed matters
2. Transformations that can be expressed with lazy evaluation
3. New projects where you can choose freely
4. When memory is a constraint

## Conclusion

Polars is genuinely faster. The 10x speedup on groupby/aggregation is real and reproducible. If you're starting a new project today and you'll be processing large data, Polars is the right choice.

For existing projects: migrating isn't trivial, the API is different. It's only worth it if you have real performance problems.
