---
title: "Kafka Basics for Data Engineers"
excerpt: "Apache Kafka is the backbone of real-time data pipelines. Before using it, there are fundamental concepts you need to understand well — here's the practical guide for data engineers."
---

Apache Kafka is the backbone of real-time data pipelines. Before using it, there are fundamental concepts you need to understand well. Here's the practical guide for data engineers.

## What problem does Kafka solve?

Without Kafka, systems communicate directly:

```
Service A → API Call → Service B → API Call → Service C
```

The problem: if B is down, A can't process. If C is slow, it blocks everything. There's no buffer, no replay.

With Kafka:

```
Service A → Kafka Topic → Service B
                       → Service C  
                       → Service D (historical replay)
```

Kafka decouples producers from consumers and persists messages for replay.

## Key concepts

**Topic**: A channel of messages. Like a table in a database, but append-only.

**Partition**: A topic is divided into partitions for parallelism. Each partition is an ordered sequence of messages.

**Offset**: The position of a message within a partition. Consumers track their offset to know what they've processed.

**Consumer Group**: A group of consumers that split the partitions of a topic among themselves. It allows horizontal scaling of consumption.

## Producer in Python

```python
from kafka import KafkaProducer
import json
from datetime import datetime

producer = KafkaProducer(
    bootstrap_servers=["kafka-broker:9092"],
    value_serializer=lambda v: json.dumps(v).encode("utf-8"),
    key_serializer=lambda k: k.encode("utf-8") if k else None,
    acks="all",        # Esperar confirmación de todos los replicas
    retries=3,
    max_in_flight_requests_per_connection=1  # Orden garantizado
)

def publish_order_event(order: dict):
    event = {
        **order,
        "event_type": "order_created",
        "timestamp": datetime.utcnow().isoformat(),
    }
    
    future = producer.send(
        topic="orders",
        key=str(order["seller_id"]),  # Misma key → misma partición → orden garantizado
        value=event,
    )
    
    # Confirmar que el mensaje fue enviado
    record_metadata = future.get(timeout=10)
    return record_metadata.offset

producer.flush()
producer.close()
```

## Consumer in Python

```python
from kafka import KafkaConsumer
import json

consumer = KafkaConsumer(
    "orders",
    bootstrap_servers=["kafka-broker:9092"],
    group_id="order-processor-v1",
    value_deserializer=lambda v: json.loads(v.decode("utf-8")),
    auto_offset_reset="earliest",    # Si es nuevo consumer group, empieza desde el principio
    enable_auto_commit=False,        # Commit manual para control exacto
    max_poll_records=500,
)

def process_batch(messages: list) -> bool:
    """Procesar un batch de mensajes. Devuelve True si todo salió bien."""
    try:
        for msg in messages:
            order = msg.value
            # Tu lógica de negocio acá
            enrich_and_load(order)
        return True
    except Exception as e:
        logger.error(f"Batch processing failed: {e}")
        return False

for message in consumer:
    success = process_batch([message])
    
    if success:
        # Solo commitear si el procesamiento fue exitoso
        consumer.commit()
    else:
        # No commitear: el mensaje se va a re-procesar
        logger.error("Message not committed, will retry")
```

## Partitioning and ordering

```python
# Si necesitás orden garantizado para un seller:
# Usar el seller_id como key → siempre va a la misma partición

producer.send("orders", key="seller_123", value=event)

# Si necesitás máximo throughput sin orden garantizado:
producer.send("orders", value=event)  # Kafka distribuye round-robin
```

## Dead Letter Queue

```python
MAIN_TOPIC = "orders"
DLQ_TOPIC = "orders-dlq"

def consume_with_dlq():
    for message in consumer:
        try:
            process(message.value)
            consumer.commit()
        except NonRetryableError as e:
            # Error irrecuperable: mover al DLQ
            producer.send(DLQ_TOPIC, value={
                "original_message": message.value,
                "error": str(e),
                "failed_at": datetime.utcnow().isoformat(),
                "topic": message.topic,
                "partition": message.partition,
                "offset": message.offset,
            })
            consumer.commit()  # Commitear para no repetir
        except RetryableError:
            # No commitear: Kafka va a re-entregar
            pass
```

## Kafka vs other alternatives

| Criteria | Kafka | RabbitMQ | AWS SQS |
|----------|-------|----------|---------|
| Throughput | Very high | High | High |
| Retention | Configurable (days/weeks) | Until consumed | 14 days max |
| Replay | Yes | No | No |
| Complexity | High | Medium | Low |
| Managed | Confluent Cloud, AWS MSK | CloudAMQP | Native AWS |

Kafka is the right choice when you need retention + replay + high throughput. For simple queues, SQS or RabbitMQ are simpler and sufficient.
