---
title: "O Que 81 Mil Pessoas Querem da IA"
excerpt: "A pesquisa da Anthropic com 81 mil pessoas revela o que a sociedade espera da IA — e traduz essas expectativas em requisitos concretos de engenharia para segurança, confiabilidade e equidade."
---

A compreensão profunda das expectativas e preocupações do usuário é fundamental para o desenvolvimento sustentável e ético da inteligência artificial. O recente estudo da Anthropic, que envolveu a coleta de dados de 81 mil indivíduos, oferece uma perspectiva empírica valiosa sobre o que a sociedade demanda da IA. Essa análise não é apenas um retrato da opinião pública, mas um guia crítico para engenheiros de dados e de IA, delineando as arquiteturas, os algoritmos e as metodologias que devem ser priorizados para construir sistemas que não sejam apenas tecnologicamente avançados, mas também socialmente aceitáveis e verdadeiramente úteis.

A escala dessa pesquisa qualitativa e quantitativa reforça uma verdade inescapável: a adoção em massa da IA não dependerá apenas de sua capacidade de executar tarefas complexas, mas de seu alinhamento com valores humanos fundamentais como segurança, confiabilidade, transparência e controle. Da perspectiva da engenharia, esses desideratos do usuário se traduzem em requisitos funcionais e não funcionais que devem ser incorporados desde as etapas iniciais de design e mantidos ao longo de todo o ciclo de vida do produto.

## Temas Centrais Derivados das Entrevistas e suas Implicações Técnicas

Os achados do estudo podem ser agrupados em vários temas recorrentes, cada um com ramificações técnicas profundas para o campo de Data Engineering e IA. Interpretar esses temas por uma lente de engenharia nos permite identificar áreas-chave para investimento e desenvolvimento.

### 1. Segurança e Controle

Os usuários expressam uma necessidade primordial de que a IA seja segura e previsível, com mecanismos claros de controle humano. Isso implica a prevenção de resultados danosos, a mitigação de viés e a capacidade de interromper ou corrigir o comportamento da IA quando necessário.

#### Implicações para Data Engineering:
A segurança começa com os dados. Os pipelines de dados devem incorporar etapas robustas de filtragem e sanitização para remover conteúdo tóxico ou tendencioso dos conjuntos de treinamento. Isso se aplica não apenas a dados de texto ou imagem, mas também aos metadados e anotações usados no treinamento por reforço com feedback humano (RLHF). Auditar a procedência dos dados e rastrear as transformações é essencial para diagnosticar e corrigir a origem de qualquer comportamento inseguro.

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

#### Implicações para IA:
A engenharia de IA se concentra no alinhamento do modelo. Técnicas como a IA Constitucional, em que os modelos são treinados para aderir a um conjunto de princípios éticos e de segurança codificados, são cruciais. O "red teaming" e os testes adversariais se tornam práticas padrão para identificar e mitigar vulnerabilidades. Os sistemas devem incorporar "guardrails" de segurança, possivelmente implementados como modelos menores e especializados, que atuem como filtros de saída ou mecanismos de correção em tempo real.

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

### 2. Confiabilidade e Precisão

A confiança do usuário se erode rapidamente diante de respostas incorretas ou inconsistentes. Os usuários querem que a IA seja uma fonte de informação confiável e um assistente preciso em suas tarefas.

#### Implicações para Data Engineering:
Os pipelines de dados devem garantir a ingestão, a transformação e o armazenamento de dados de alta qualidade. Isso inclui mecanismos robustos de validação de dados, deduplicação e resolução de inconsistências. A implementação de arquiteturas de "Retrieval-Augmented Generation" (RAG) exige uma gestão meticulosa de bases de conhecimento externas, garantindo que os documentos recuperados sejam atuais, confiáveis e relevantes. Os Feature Stores desempenham um papel crucial na entrega de características coerentes e atualizadas aos modelos.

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

#### Implicações para IA:
Os modelos devem ser avaliados não apenas por métricas tradicionais como acurácia ou F1-score, mas também por sua veracidade, coerência e ausência de alucinações. Isso exige o desenvolvimento de métricas específicas para avaliação da geração de texto (correção factual, similaridade semântica). A combinação de modelos generativos com sistemas de recuperação de informação (RAG) é uma estratégia-chave para ancorar as respostas em fatos verificáveis. Além disso, o monitoramento contínuo do desempenho do modelo e a detecção de "drift" de dados ou do modelo são essenciais para manter a confiabilidade ao longo do tempo.

### 3. Transparência e Explicabilidade (XAI)

Os usuários não querem apenas que a IA funcione, mas também entender *por que* ela funciona de determinada maneira. A capacidade de um modelo de explicar suas decisões é crucial para construir confiança e para sua adoção em domínios críticos.

#### Implicações para Data Engineering:
Devem ser projetados sistemas para registrar e auditar as entradas, saídas e o processo de inferência do modelo. Isso inclui o rastreamento das características de entrada utilizadas, os pesos de atenção (em modelos transformers) e qualquer decisão intermediária do modelo. Os "feature stores" podem desempenhar um papel no rastreamento da importância das características ao longo do tempo.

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

#### Implicações para IA:
Pesquisa e desenvolvimento em XAI são essenciais. Técnicas como SHAP (SHapley Additive exPlanations) e LIME (Local Interpretable Model-agnostic Explanations) podem fornecer explicações post-hoc sobre a contribuição de cada característica para uma previsão específica. Para modelos baseados em transformers, a visualização dos pesos de atenção pode oferecer informações sobre quais partes da entrada foram mais influentes. A integração de componentes simbólicos ou baseados em regras com modelos de aprendizado profundo também pode melhorar a explicabilidade.

### 4. Personalização e Adaptabilidade

Os usuários desejam que a IA compreenda seu contexto individual, suas preferências, e se adapte às suas necessidades em mudança, o que exige um equilíbrio entre personalização e privacidade.

#### Implicações para Data Engineering:
A arquitetura deve suportar a ingestão e o processamento de dados em tempo real para manter perfis de usuário atualizados e o contexto da sessão. Isso implica o uso de bancos de dados de baixa latência e sistemas de mensageria como o Kafka. A gestão de "feature stores" capazes de servir características personalizadas a modelos em tempo real é fundamental. A federação de dados para personalização sem mover dados sensíveis do dispositivo do usuário também é uma consideração importante.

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

#### Implicações para IA:
Os modelos devem ser capazes de aprender com poucas amostras (few-shot learning) ou se adaptar continuamente às interações do usuário. Isso pode envolver técnicas de meta-aprendizado ou o ajuste fino incremental do modelo com dados específicos do usuário, sempre dentro de um rigoroso arcabouço de privacidade. A gestão do contexto da conversa por meio de janelas de contexto estendidas ou mecanismos de memória externa é vital para a adaptabilidade.

### 5. Utilidade e Produtividade

Os usuários buscam que a IA seja uma ferramenta prática que os ajude a ser mais eficientes no trabalho e na vida cotidiana, liberando-os de tarefas monótonas ou complexas.

#### Implicações para Data Engineering:
Isso exige a construção de APIs de IA eficientes, escaláveis e bem documentadas que permitam uma integração fluida com aplicações existentes. Os sistemas de inferência devem ser otimizados para baixa latência e alto desempenho. Os pipelines de dados devem ser projetados para alimentar os modelos com os dados corretos no momento adequado, viabilizando fluxos de trabalho baseados em IA.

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

#### Implicações para IA:
O desenvolvimento de modelos multimodais e agentes de IA capazes de decompor e executar tarefas complexas é crucial. Isso implica pesquisa em planejamento, raciocínio e na capacidade de interagir com ferramentas externas. A otimização de modelos para casos de uso específicos por meio de fine-tuning com conjuntos de dados relevantes melhora a utilidade.

### 6. Privacidade e Segurança de Dados

A preocupação com a forma como a IA lida com dados pessoais é generalizada. Os usuários exigem proteção robusta de suas informações e controle sobre seu uso.

#### Implicações para Data Engineering:
A implementação de técnicas de privacidade diferencial, aprendizado federado e computação multipartidária segura é imperativa. Os sistemas devem ser projetados seguindo os princípios de "privacy by design" e "security by design". Isso inclui a anonimização e pseudonimização de dados, a criptografia em repouso e em trânsito, e o estabelecimento de controles de acesso estritos e políticas de retenção de dados.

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

#### Implicações para IA:
O desenvolvimento de modelos que podem ser treinados e operados com menos dados sensíveis, ou com dados que foram rigorosamente anonimizados, é uma área ativa de pesquisa. A IA deve ser projetada para respeitar as permissões dos usuários e as regulamentações de privacidade, como o GDPR e o CCPA.

### 7. Ética e Equidade

Subjacente a todos os demais pontos está a expectativa de que a IA opere de maneira ética, justa e sem introduzir ou amplificar os viéses já existentes na sociedade.

#### Implicações para Data Engineering:
A detecção e mitigação de viés nos conjuntos de dados é uma etapa crítica. Isso envolve auditorias sistemáticas dos dados de treinamento para identificar representações desequilibradas ou injustas, e a implementação de técnicas de reamostragem ou ponderação para corrigir esses viéses antes do treinamento do modelo. Devem ser estabelecidas métricas de equidade para monitorar os resultados do modelo.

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

#### Implicações para IA:
A pesquisa em técnicas de mitigação de viés (pré-processamento, em-processamento e pós-processamento)
