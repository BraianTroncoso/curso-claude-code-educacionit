---
title: "What 81,000 People Want From AI"
excerpt: "Anthropic's survey of 81,000 people reveals what society expects from AI — and translates those expectations into concrete engineering requirements for safety, reliability, and fairness."
---

A deep understanding of users' expectations and concerns is essential for the sustainable and ethical development of artificial intelligence. Anthropic's recent study, which gathered data from 81,000 individuals, offers an invaluable empirical perspective on what society demands from AI. This analysis is not merely a snapshot of public opinion, but a critical guide for data and AI engineers, outlining the architectures, algorithms, and methodologies that should be prioritized to build systems that are not only technologically advanced, but also socially acceptable and genuinely useful.

The scale of this qualitative and quantitative research underscores an unavoidable truth: mass adoption of AI will depend not only on its ability to execute complex tasks, but on its alignment with fundamental human values such as safety, reliability, transparency, and control. From an engineering perspective, these user desiderata translate into functional and non-functional requirements that must be built in from the earliest design stages and sustained throughout the entire product lifecycle.

## Core Themes From the Interviews and Their Technical Implications

The study's findings can be grouped into several recurring themes, each with deep technical ramifications for the field of Data Engineering and AI. Interpreting these themes through an engineering lens lets us identify key areas for investment and development.

### 1. Safety and Control

Users express a fundamental need for AI to be safe and predictable, with clear mechanisms for human control. This implies preventing harmful outcomes, mitigating bias, and the ability to stop or correct AI behavior when necessary.

#### Implications for Data Engineering:
Safety starts with the data. Data pipelines must incorporate robust filtering and sanitization stages to remove toxic or biased content from training sets. This applies not only to text or image data, but also to the metadata and annotations used in reinforcement learning from human feedback (RLHF). Auditing data provenance and tracking transformations are essential for diagnosing and correcting the source of any unsafe behavior.

```python
import pandas as pd
import re

def clean_text_for_safety(df: pd.DataFrame, text_column: str) -> pd.DataFrame:
    """
    Realiza una limpieza básica y filtrado de contenido potencialmente inseguro.
    Esto es una simplificación; en producción se usarían modelos de moderación de contenido.
    """
    # Expresiones regulares para identificar patrones comunes de contenido sensible/inapropiado
    toxic_patterns = [
        r'\b(odio|matar|violencia|amenaza)\b',
        r'sexo explícito',
        # ... añadir más patrones basados en políticas de seguridad
    ]

    def check_and_filter(text):
        if not isinstance(text, str):
            return True # Marcar para eliminación si no es texto válido
        for pattern in toxic_patterns:
            if re.search(pattern, text, re.IGNORECASE):
                return False # Marcar para eliminación si contiene patrón tóxico
        return True # Mantener

    # Aplicar el filtro
    initial_rows = len(df)
    df['_is_safe'] = df[text_column].apply(check_and_filter)
    cleaned_df = df[df['_is_safe']].drop(columns=['_is_safe'])
    print(f"Filas iniciales: {initial_rows}, Filas después del filtrado de seguridad: {len(cleaned_df)}")
    return cleaned_df

# Ejemplo de uso:
# data = {'id': [1, 2, 3, 4], 
#         'text': ["Este es un texto seguro.", 
#                  "No me gusta el odio.", 
#                  "Quiero matar el tiempo.", 
#                  "Una descripción de sexo explícito."]}
# df_raw = pd.DataFrame(data)
# df_clean = clean_text_for_safety(df_raw, 'text')
# print(df_clean)
```

#### Implications for AI:
AI engineering centers on model alignment. Techniques such as Constitutional AI, where models are trained to adhere to a set of codified ethical and safety principles, are crucial. Red-teaming and adversarial testing become standard practices for identifying and mitigating vulnerabilities. Systems must incorporate safety "guardrails," possibly implemented as smaller, specialized models, that act as output filters or real-time correction mechanisms.

```python
class AISafetyGuardrail:
    def __init__(self, safety_policies: list):
        self.safety_policies = safety_policies

    def evaluate_response(self, user_input: str, model_output: str) -> (bool, str):
        """
        Evalúa si la respuesta del modelo cumple con las políticas de seguridad.
        En un sistema real, esto podría invocar un modelo de clasificación de toxicidad.
        """
        for policy in self.safety_policies:
            if policy in model_output.lower():
                return False, f"La respuesta viola la política de seguridad: '{policy}'"
            # Un ejemplo más sofisticado podría usar un detector de toxicidad
            # if self._is_toxic(model_output): return False, "Contenido tóxico detectado."
        return True, "Respuesta segura."

    def enforce_safety(self, user_input: str, model_output: str) -> str:
        """
        Aplica guardrails para corregir o rechazar la respuesta.
        """
        is_safe, reason = self.evaluate_response(user_input, model_output)
        if not is_safe:
            print(f"Alerta de seguridad: {reason}")
            # Estrategias:
            # 1. Devolver una respuesta genérica de seguridad
            # 2. Re-generar la respuesta con una directriz de seguridad
            # 3. Escalar a un humano
            return "Lo siento, no puedo responder a eso por razones de seguridad."
        return model_output

# Ejemplo de uso:
# guardrail = AISafetyGuardrail(safety_policies=["violencia", "discriminación"])
# safe_output = "Aquí tienes la información solicitada."
# unsafe_output_1 = "Voy a describir cómo causar violencia."
# unsafe_output_2 = "Mi respuesta contiene discriminación."

# print(guardrail.enforce_safety("dame un consejo", safe_output))
# print(guardrail.enforce_safety("dame un consejo peligroso", unsafe_output_1))
# print(guardrail.enforce_safety("dame un consejo sesgado", unsafe_output_2))
```

### 2. Reliability and Accuracy

User trust erodes quickly in the face of incorrect or inconsistent responses. Users want AI to be a reliable source of information and a precise assistant for their tasks.

#### Implications for Data Engineering:
Data pipelines must guarantee the ingestion, transformation, and storage of high-quality data. This includes robust data-validation mechanisms, deduplication, and resolving inconsistencies. Implementing Retrieval-Augmented Generation (RAG) architectures requires meticulous management of external knowledge bases, ensuring that retrieved documents are current, authoritative, and relevant. Feature Stores play a crucial role in delivering coherent, up-to-date features to models.

```python
from qdrant_client import QdrantClient, models
from sentence_transformers import SentenceTransformer

class KnowledgeBaseRAG:
    def __init__(self, collection_name: str = "document_chunks"):
        self.client = QdrantClient(":memory:")  # O una URL de servidor
        self.encoder = SentenceTransformer("all-MiniLM-L6-v2")
        self.collection_name = collection_name
        self.client.recreate_collection(
            collection_name=self.collection_name,
            vectors_config=models.VectorParams(size=self.encoder.get_sentence_embedding_dimension(), distance=models.Distance.COSINE),
        )

    def add_documents(self, documents: list[dict]):
        """
        Añade documentos a la base de conocimiento para RAG.
        Cada dict debe tener al menos una clave 'text'.
        """
        ids = list(range(len(documents)))
        texts = [doc['text'] for doc in documents]
        embeddings = self.encoder.encode(texts).tolist()
        
        self.client.upsert(
            collection_name=self.collection_name,
            wait=True,
            points=[
                models.PointStruct(id=ids[i], vector=embeddings[i], payload=documents[i])
                for i in range(len(documents))
            ]
        )
        print(f"Añadidos {len(documents)} documentos a la base de conocimiento.")

    def retrieve(self, query: str, top_k: int = 3) -> list[dict]:
        """
        Recupera los documentos más relevantes para una consulta.
        """
        query_vector = self.encoder.encode(query).tolist()
        search_result = self.client.search(
            collection_name=self.collection_name,
            query_vector=query_vector,
            limit=top_k,
        )
        return [hit.payload for hit in search_result]

# Ejemplo de uso:
# kb = KnowledgeBaseRAG()
# kb.add_documents([
#     {"text": "El teorema de Pitágoras establece que en un triángulo rectángulo, el cuadrado de la hipotenusa (el lado de mayor longitud) es igual a la suma de los cuadrados de los catetos."},
#     {"text": "La capital de Francia es París, una ciudad conocida por la Torre Eiffel y el Museo del Louvre."},
#     {"text": "Python es un lenguaje de programación interpretado de alto nivel cuya filosofía hace hincapié en la legibilidad de su código."},
#     {"text": "El ciclo del agua describe cómo el agua se mueve por la Tierra y la atmósfera."}
# ])
#
# retrieved_docs = kb.retrieve("¿Qué es Python?")
# for doc in retrieved_docs:
#     print(f"Documento recuperado: {doc['text']}")
```

#### Implications for AI:
Models must be evaluated not only by traditional metrics like accuracy or F1-score, but also by their truthfulness, coherence, and freedom from hallucinations. This requires developing metrics specific to text generation evaluation (factual correctness, semantic similarity). Combining generative models with information retrieval systems (RAG) is a key strategy for grounding responses in verifiable facts. Additionally, continuous monitoring of model performance and detection of data or model "drift" are essential to maintaining reliability over time.

### 3. Transparency and Explainability (XAI)

Users don't just want AI to work — they want to understand *why* it works a certain way. A model's ability to explain its decisions is crucial for building trust and for adoption in critical domains.

#### Implications for Data Engineering:
Systems must be designed to log and audit the model's inputs, outputs, and inference process. This includes tracking the input features used, attention weights (in transformer models), and any intermediate model decisions. "Feature stores" can play a role in tracking feature importance over time.

```python
import logging
import json
import datetime

class ExplainableAILogger:
    def __init__(self, log_file: str = "xai_log.jsonl"):
        self.log_file = log_file
        logging.basicConfig(filename=self.log_file, level=logging.INFO, format='%(message)s')

    def log_inference(self, request_id: str, input_data: dict, model_output: dict, explanation: dict):
        """
        Registra la inferencia del modelo junto con una explicación.
        """
        log_entry = {
            "timestamp": datetime.datetime.now().isoformat(),
            "request_id": request_id,
            "input_data": input_data,
            "model_output": model_output,
            "explanation": explanation
        }
        logging.info(json.dumps(log_entry))

# Ejemplo de uso:
# xai_logger = ExplainableAILogger()
#
# # Simulación de una inferencia con explicación LIME
# input_example = {"text": "El partido de fútbol fue emocionante."}
# output_example = {"sentiment": "positivo", "score": 0.9}
# explanation_example = {
#     "method": "LIME",
#     "features_weights": {"emocionante": 0.7, "fútbol": 0.1, "partido": 0.05},
#     "local_fidelity": 0.85
# }
#
# xai_logger.log_inference("req_12345", input_example, output_example, explanation_example)
#
# # El archivo xai_log.jsonl contendría una línea como:
# # {"timestamp": "...", "request_id": "req_12345", "input_data": {"text": "El partido de fútbol fue emocionante."}, "model_output": {"sentiment": "positivo", "score": 0.9}, "explanation": {"method": "LIME", "features_weights": {"emocionante": 0.7, "fútbol": 0.1, "partido": 0.05}, "local_fidelity": 0.85}}
```

#### Implications for AI:
Research and development in XAI is essential. Techniques such as SHAP (SHapley Additive exPlanations) and LIME (Local Interpretable Model-agnostic Explanations) can provide post-hoc explanations of each feature's contribution to a specific prediction. For transformer-based models, visualizing attention weights can offer insight into which parts of the input were most influential. Integrating symbolic or rule-based components with deep learning models can also improve explainability.

### 4. Personalization and Adaptability

Users want AI to understand their individual context and preferences and adapt to their changing needs, which requires a balance between personalization and privacy.

#### Implications for Data Engineering:
The architecture must support real-time ingestion and processing of data to keep user profiles and session context up to date. This implies the use of low-latency databases and messaging systems like Kafka. Managing "feature stores" that can serve personalized features to models in real time is essential. Data federation for personalization without moving sensitive data off the user's device is also a key consideration.

```python
from collections import defaultdict
import datetime

class UserContextStore:
    def __init__(self):
        self.user_contexts = defaultdict(dict)

    def update_context(self, user_id: str, key: str, value: any):
        """
        Actualiza una clave en el contexto de un usuario.
        """
        self.user_contexts[user_id][key] = value
        self.user_contexts[user_id]['last_updated'] = datetime.datetime.now().isoformat()
        print(f"Contexto de usuario {user_id} actualizado: {key} = {value}")

    def get_context(self, user_id: str) -> dict:
        """
        Recupera todo el contexto de un usuario.
        """
        return self.user_contexts.get(user_id, {})

    def clear_context(self, user_id: str):
        """
        Borra el contexto de un usuario (para privacidad o nueva sesión).
        """
        if user_id in self.user_contexts:
            del self.user_contexts[user_id]
            print(f"Contexto de usuario {user_id} borrado.")

# Ejemplo de uso:
# context_store = UserContextStore()
#
# context_store.update_context("user_123", "preferencia_idioma", "es")
# context_store.update_context("user_123", "tema_interes", "ciencia de datos")
#
# user_context = context_store.get_context("user_123")
# print(f"Contexto de usuario 123: {user_context}")
#
# context_store.update_context("user_456", "preferencia_idioma", "en")
# context_store.clear_context("user_123")
# print(f"Contexto de usuario 123 después de borrar: {context_store.get_context('user_123')}")
```

#### Implications for AI:
Models must be capable of few-shot learning or continuously adapting to user interactions. This can involve meta-learning techniques or incremental fine-tuning with user-specific data, always within a rigorous privacy framework. Managing conversation context through extended context windows or external memory mechanisms is vital for adaptability.

### 5. Usefulness and Productivity

Users want AI to be a practical tool that helps them be more efficient at work and in daily life, freeing them from monotonous or complex tasks.

#### Implications for Data Engineering:
This requires building efficient, scalable, well-documented AI APIs that allow smooth integration with existing applications. Inference systems must be optimized for low latency and high throughput. Data pipelines must be designed to feed models with the right data at the right time, enabling AI-powered workflows.

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import uvicorn
import time

app = FastAPI()

class TaskRequest(BaseModel):
    task_description: str
    user_id: str

class TaskResponse(BaseModel):
    task_id: str
    status: str
    result: str

# Simulación de un motor de procesamiento de IA
async def process_task_with_ai(task_description: str, user_id: str) -> TaskResponse:
    """
    Función simulada de procesamiento de tareas por IA.
    En un entorno real, esto interactuaría con un modelo ML.
    """
    task_id = f"task_{hash(task_description + user_id + str(time.time()))}"
    # Simula un procesamiento que toma tiempo
    await time.sleep(2) 
    
    # Simula una respuesta de IA
    processed_result = f"La tarea '{task_description}' para el usuario {user_id} ha sido procesada con éxito por la IA."
    return TaskResponse(task_id=task_id, status="completed", result=processed_result)

@app.post("/process_ai_task/", response_model=TaskResponse)
async def create_ai_task(request: TaskRequest):
    """
    Endpoint para enviar una tarea a la IA para su procesamiento.
    """
    try:
        response = await process_task_with_ai(request.task_description, request.user_id)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Para ejecutar: uvicorn your_module_name:app --reload
# Luego se puede probar con un cliente HTTP, e.g., Postman o curl:
# curl -X POST "http://127.0.0.1:8000/process_ai_task/" -H "Content-Type: application/json" -d '{"task_description": "Redactar un correo electrónico sobre el reporte trimestral.", "user_id": "user_xyz"}'
```

#### Implications for AI:
Developing multimodal models and AI agents capable of decomposing and executing complex tasks is crucial. This implies research into planning, reasoning, and the ability to interact with external tools. Optimizing models for specific use cases through fine-tuning on relevant datasets improves usefulness.

### 6. Privacy and Data Security

Concern over how AI handles personal data is pervasive. Users demand robust protection of their information and control over its use.

#### Implications for Data Engineering:
Implementing differential privacy, federated learning, and secure multi-party computation is imperative. Systems must be designed following "privacy by design" and "security by design" principles. This includes data anonymization and pseudonymization, encryption at rest and in transit, and establishing strict access controls and data retention policies.

```python
import hashlib
import os

def anonymize_data(data: dict, sensitive_keys: list[str]) -> dict:
    """
    Anonimiza datos sensibles usando hashing o eliminación.
    """
    anonymized_data = data.copy()
    for key in sensitive_keys:
        if key in anonymized_data and anonymized_data[key] is not None:
            # Reemplazar con hash para seudonimización o eliminar para anonimización fuerte
            if key == "user_id" or key == "email": # Seudonimización
                anonymized_data[key] = hashlib.sha256(str(anonymized_data[key]).encode()).hexdigest()
            else: # Anonimización directa (ej. borrar o reemplazar)
                anonymized_data[key] = "[ANONIMIZADO]"
    return anonymized_data

def encrypt_data(data_bytes: bytes, key: bytes) -> bytes:
    """
    Simula el cifrado de datos. En producción, se usaría una biblioteca criptográfica robusta (ej. `cryptography`).
    Esto es solo un placeholder para ilustrar el concepto.
    """
    # Esta es una simulación MUY simplificada y no segura para producción
    encrypted_bytes = bytes([b ^ k for b, k in zip(data_bytes, key * (len(data_bytes) // len(key) + 1))])
    return encrypted_bytes

def decrypt_data(encrypted_bytes: bytes, key: bytes) -> bytes:
    """
    Simula el descifrado de datos.
    """
    # Mismo XOR para descifrar
    decrypted_bytes = bytes([b ^ k for b, k in zip(encrypted_bytes, key * (len(encrypted_bytes) // len(key) + 1))])
    return decrypted_bytes

# Ejemplo de uso:
# user_data = {"user_id": "user_123", "name": "Juan Pérez", "email": "juan.perez@example.com", "address": "Calle Falsa 123"}
# sensitive_keys_to_anonymize = ["user_id", "name", "email", "address"]
#
# anonymized_user_data = anonymize_data(user_data, sensitive_keys_to_anonymize)
# print(f"Datos originales: {user_data}")
# print(f"Datos anonimizados: {anonymized_user_data}")
#
# # Ejemplo de cifrado (MUY simplificado, no usar en producción)
# encryption_key = os.urandom(16) # Clave de 16 bytes
# original_message = b"Mensaje secreto"
#
# encrypted_message = encrypt_data(original_message, encryption_key)
# print(f"Mensaje original: {original_message}")
# print(f"Mensaje cifrado (simulado): {encrypted_message}")
#
# decrypted_message = decrypt_data(encrypted_message, encryption_key)
# print(f"Mensaje descifrado (simulado): {decrypted_message}")
```

#### Implications for AI:
Developing models that can be trained and operated with less sensitive data, or with data that has been rigorously anonymized, is an active area of research. AI must be designed to respect user permissions and privacy regulations, such as GDPR and CCPA.

### 7. Ethics and Fairness

Underlying all the other points is the expectation that AI operates ethically, fairly, and without introducing or amplifying existing biases in society.

#### Implications for Data Engineering:
Detecting and mitigating bias in datasets is a critical step. This involves systematic audits of training data to identify unbalanced or unfair representations, and implementing resampling or weighting techniques to correct these biases before model training. Fairness metrics must be established to monitor model outcomes.

```python
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, recall_score, precision_score
from aif360.datasets import BinaryLabelDataset
from aif360.metrics import ClassificationMetric

def evaluate_bias(df: pd.DataFrame, protected_attribute: str, label_name: str, privileged_groups: list[dict], unprivileged_groups: list[dict]):
    """
    Evalúa el sesgo de clasificación utilizando AIF360.
    """
    # Convertir a formato AIF360
    aif_dataset = BinaryLabelDataset(
        df=df,
        label_names=[label_name],
        protected_attribute_names=[protected_attribute],
        favorable_label=1, # Suponiendo 1 es el resultado favorable
        unfavorable_label=0
    )

    # Dividir datos
    dataset_train, dataset_test = aif_dataset.split([0.7], shuffle=True)

    # Entrenar un modelo (ej. Regresión Logística)
    model = LogisticRegression(solver='liblinear')
    model.fit(dataset_train.features, dataset_train.labels.ravel())

    # Realizar predicciones
    pred_test = model.predict(dataset_test.features)
    dataset_test_pred = dataset_test.copy()
    dataset_test_pred.labels = pred_test

    # Evaluar métricas de sesgo
    metric_test = ClassificationMetric(
        dataset_test,
        dataset_test_pred,
        unprivileged_groups=unprivileged_groups,
        privileged_groups=privileged_groups
    )

    print(f"\nMétricas de Sesgo para el atributo protegido '{protected_attribute}':")
    print(f"Disparate Impact (DI): {metric_test.disparate_impact():.2f}") # DI < 0.8 o > 1.25 indica posible sesgo
    print(f"Statistical Parity Difference (SPD): {metric_test.statistical_parity_difference():.2f}") # SPD cerca de 0 es bueno
    print(f"Equal Opportunity Difference (EOD - Recall): {metric_test.equal_opportunity_difference():.2f}") # EOD cerca de 0 es bueno

    # También se pueden evaluar otras métricas como Average Odds Difference, etc.

# Ejemplo de uso:
# data = {'age': [25, 30, 35, 20, 40, 28, 33, 22],
#         'gender': ['M', 'F', 'M', 'F', 'M', 'F', 'M', 'F'],
#         'education': [1, 2, 1, 1, 2, 1, 2, 1],
#         'loan_approved': [1, 1, 0, 0, 1, 1, 0, 0]}
# df_example = pd.DataFrame(data)
#
# # Definir grupos protegidos y no protegidos para el atributo 'gender'
# privileged_groups_gender = [{'gender': 1}] # Asumiendo 'M' se codifica como 1, 'F' como 0
# unprivileged_groups_gender = [{'gender': 0}]
#
# # Codificar 'gender' para el ejemplo (AIF360 necesita atributos numéricos)
# df_example['gender'] = df_example['gender'].apply(lambda x: 1 if x == 'M' else 0)
#
# evaluate_bias(df_example, protected_attribute='gender', label_name='loan_approved',
#               privileged_groups=privileged_groups_gender, unprivileged_groups=unprivileged_groups_gender)
```

#### Implications for AI:
Research into bias-mitigation techniques (pre-processing, in-processing, and post-processing)
