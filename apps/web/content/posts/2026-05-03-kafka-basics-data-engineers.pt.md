---
title: "Fundamentos de Kafka para Data Engineers"
excerpt: "O Apache Kafka é a espinha dorsal dos pipelines de dados em tempo real. Antes de usá-lo, há conceitos fundamentais que você precisa entender bem — aqui vai o guia prático para data engineers."
---

O Apache Kafka é a espinha dorsal dos pipelines de dados em tempo real. Antes de usá-lo, há conceitos fundamentais que você precisa entender bem. Aqui vai o guia prático para data engineers.

## Que problema o Kafka resolve?

Sem Kafka, os sistemas se comunicam diretamente:

```
Service A → API Call → Service B → API Call → Service C
```

O problema: se B está fora do ar, A não pode processar. Se C é lento, bloqueia tudo. Não há buffer, não há replay.

Com Kafka:

```
Service A → Kafka Topic → Service B
                       → Service C  
                       → Service D (replay histórico)
```

O Kafka desacopla produtores de consumidores e persiste mensagens para replay.

## Conceitos-chave

**Topic**: Um canal de mensagens. Como uma tabela em um banco de dados, mas append-only.

**Partition**: Um topic é dividido em partições para paralelismo. Cada partição é uma sequência ordenada de mensagens.

**Offset**: A posição de uma mensagem dentro de uma partição. Os consumers rastreiam seu offset para saber o que já processaram.

**Consumer Group**: Um grupo de consumers que dividem as partições de um topic entre si. Permite escalar horizontalmente o consumo.

## Producer em Python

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

## Consumer em Python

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

## Particionamento e ordenação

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

## Kafka vs outras alternativas

| Critério | Kafka | RabbitMQ | AWS SQS |
|----------|-------|----------|---------|
| Throughput | Muito alto | Alto | Alto |
| Retenção | Configurável (dias/semanas) | Até o consumo | 14 dias no máximo |
| Replay | Sim | Não | Não |
| Complexidade | Alta | Média | Baixa |
| Gerenciado | Confluent Cloud, AWS MSK | CloudAMQP | Nativo AWS |

O Kafka é a escolha certa quando você precisa de retenção + replay + alto throughput. Para filas simples, SQS ou RabbitMQ são mais simples e suficientes.
