---
title: "Rodando uma agência de tecnologia com agentes de IA, inteiramente no tier gratuito do Gemini"
excerpt: "Um desenvolvedor solo em Taiwan automatizou conteúdo, vendas, segurança e operações de uma agência de tecnologia usando quatro agentes de IA no tier gratuito do Gemini 2.5 Flash, com custo de $0/mês em LLM."
---

## Automatizando uma agência de tecnologia com agentes de IA no tier gratuito do Gemini

### Introdução

No mundo atual, a automação e a inteligência artificial (IA) são ferramentas cruciais para otimizar processos e reduzir custos. Como desenvolvedor solo em Taiwan, consegui automatizar completamente minha agência de tecnologia utilizando quatro agentes de IA que lidam com conteúdo, vendas, segurança e operações. Tudo isso roda no tier gratuito do Gemini 2.5 Flash, o que me permite manter um custo mensal de $0 em modelos de linguagem (LLM).

### Arquitetura do Sistema

#### Componentes Principais

1. **Agentes de IA**: Quatro agentes construídos com o OpenClaw, uma plataforma de agentes de IA de código aberto.
2. **Ambiente de Execução**: Windows Subsystem for Linux 2 (WSL2) na minha máquina local, gerenciado com timers do systemd.
3. **Infraestrutura**: Vercel (tier hobby) e Firebase (tier gratuito) para hospedagem e banco de dados.
4. **APIs e Serviços**: Telegram Bot, Resend, Jina Reader para tarefas específicas como envio de mensagens e leitura de conteúdo web.

### Funcionamento Diário dos Agentes

#### Geração de Conteúdo Social

- **Processo**:
  1. **Geração Inicial**: Os agentes geram 8 publicações sociais por dia para diferentes plataformas.
  2. **Autorrevisão**: Cada publicação é revisada pelo próprio agente para garantir sua qualidade.
  3. **Reescrita se Necessário**: Se a pontuação de qualidade for baixa, o agente reescreve a publicação até atingir um padrão aceitável.

- **Código de Exemplo**:
  ```python
  def generate_social_post(platform):
      # Leer archivos de inteligencia locales
      intelligence = read_intelligence_files()
      
      # Generar publicación inicial
      initial_post = generate_post(intelligence)
      
      # Auto-revisión
      quality_score = review_post(initial_post)
      
      # Reescritura si es necesario
      while quality_score < MIN_QUALITY_THRESHOLD:
          initial_post = rewrite_post(initial_post)
          quality_score = review_post(initial_post)
      
      return initial_post

  def read_intelligence_files():
      # Leer archivos Markdown locales
      intelligence_files = glob.glob('intelligences/*.md')
      intelligence = {}
      for file in intelligence_files:
          with open(file, 'r') as f:
              intelligence[file] = f.read()
      return intelligence
  ```

#### Gerenciamento de Leads de Vendas

- **Processo**:
  1. **Identificação de Leads**: Os agentes escaneiam fontes de leads potenciais.
  2. **Qualificação de Leads**: Cada lead é pontuado com base em critérios predefinidos.
  3. **Acompanhamento e Conversão**: Os leads qualificados são acompanhados e convertidos em clientes.

- **Código de Exemplo**:
  ```python
  def handle_sales_lead(lead):
      # Calificar lead
      lead_score = score_lead(lead)
      
      # Seguimiento y conversión
      if lead_score > MIN_LEAD_SCORE:
          follow_up_lead(lead)
          convert_to_client(lead)

  def score_lead(lead):
      # Calcular puntuación basada en criterios
      criteria = ['email_domain', 'company_size', 'industry']
      score = sum([evaluate_criteria(lead, c) for c in criteria])
      return score
  ```

#### Varredura de Segurança

- **Processo**:
  1. **Análise de Vulnerabilidades**: Os agentes analisam regularmente o código e as dependências para identificar vulnerabilidades.
  2. **Geração de Relatórios**: Relatórios detalhados de segurança são gerados.
  3. **Ações Corretivas**: As ações necessárias para mitigar as vulnerabilidades são implementadas automaticamente.

- **Código de Exemplo**:
  ```python
  def scan_security():
      # Analizar código y dependencias
      vulnerabilities = analyze_code_and_dependencies()
      
      # Generar informe
      report = generate_security_report(vulnerabilities)
      
      # Acciones correctivas
      apply_patches(vulnerabilities)

  def analyze_code_and_dependencies():
      # Usar herramientas de análisis de seguridad
      vulnerabilities = []
      for tool in SECURITY_TOOLS:
          vulnerabilities.extend(run_security_tool(tool))
      return vulnerabilities
  ```

#### Operações

- **Processo**:
  1. **Monitoramento do Sistema**: Os agentes monitoram constantemente o estado do sistema.
  2. **Manutenção Preventiva**: Tarefas de manutenção preventiva são realizadas.
  3. **Resposta a Incidentes**: Em caso de incidentes, protocolos de resposta automática são acionados.

- **Código de Exemplo**:
  ```python
  def monitor_system():
      # Monitorear estado del sistema
      system_status = check_system_status()
      
      # Mantenimiento preventivo
      perform_preventive_maintenance(system_status)
      
      # Respuesta a incidentes
      if system_status['incident']:
          handle_incident(system_status['incident'])

  def check_system_status():
      # Verificar CPU, memoria, disco, etc.
      status = {
          'cpu': check_cpu_usage(),
          'memory': check_memory_usage(),
          'disk': check_disk_usage(),
          'incident': check_for_incidents()
      }
      return status
  ```

### Otimização de Tokens

Para maximizar a eficiência e minimizar o uso de tokens, implementei uma estratégia de otimização:

1. **Leitura de Arquivos Locais**: Os agentes leem arquivos de inteligência locais em formato Markdown, o que não consome tokens.
2. **Prompts Focados**: Cada solicitação ao LLM inclui um prompt focado com todo o contexto necessário.
3. **Respostas Concisas**: As respostas dos agentes são processadas e colocadas em ação imediatamente, evitando conversas longas.

- **Código de Exemplo**:
  ```python
  def optimize_token_usage(prompt, context):
      # Leer archivos de inteligencia locales
      intelligence = read_intelligence_files()
      
      # Construir prompt focal
      full_prompt = f"{prompt} {context} {intelligence}"
      
      # Enviar solicitud a LLM
      response = send_to_llm(full_prompt)
      
      # Procesar y actuar
      action = parse_response(response)
      execute_action(action)

  def send_to_llm(prompt):
      # Enviar solicitud a Gemini 2.5 Flash
      response = requests.post(GEMINI_API_URL, json={'prompt': prompt})
      return response.json()['text']
  ```

### Pipeline de Pesquisa

O pipeline de pesquisa, que inclui a coleta de notícias e conteúdo web, não consome tokens de LLM. Utilizo feeds RSS, HN (Hacker News) e web scraping, junto com o Jina Reader, para obter informações relevantes.

- **Código de Exemplo**:
  ```python
  def research_pipeline():
      # Recopilar noticias y contenido web
      news = fetch_rss_feeds()
      hn_posts = fetch_hn_posts()
      web_content = scrape_web_pages()
      
      # Procesar y almacenar información
      processed_info = process_information(news + hn_posts + web_content)
      store_information(processed_info)

  def fetch_rss_feeds():
      # Obtener feeds RSS
      feeds = []
      for url in RSS_FEEDS:
          feed = feedparser.parse(url)
          feeds.extend(feed.entries)
      return feeds
  ```

### Resultados e Estatísticas

- **Contas do Threads Automatizadas**: 27 contas, 12 mil+ seguidores, 3,3 milhões+ de visualizações.
- **Timers e Scripts**: 25 timers do systemd, 62 scripts, 19 arquivos de inteligência.
- **Utilização de RPD**: 7% (105/1.500) — 93% de capacidade restante.
- **Custo Mensal**: $0 em LLM + ~$5 em infraestrutura (Vercel hobby + Firebase gratuito).

### Problemas e Lições Aprendidas

- **Cobrança Inesperada**: Criei uma API key a partir de um projeto do GCP com faturamento habilitado, em vez do AI Studio, o que resultou em uma fatura de $127 em 7 dias. A lição é sempre criar as chaves de API diretamente a partir do AI Studio.
- **Loop de Engajamento**: Um erro no loop de engajamento fez com que todos os posts fossem iterados em vez de apenas os top N, consumindo 800 RPD em um dia e deixando outras tarefas sem recursos.
- **Conflito nas Atualizações do Telegram**: As verificações de saúde do Telegram chamavam `getUpdates`, o que entrava em conflito com o gateway de long polling, resultando em 18 mensagens duplicadas em 3 minutos.

### Conclusão

A automação com agentes de IA permitiu que minha agência de tecnologia funcionasse com eficiência e custo mínimo. Ao aproveitar o tier gratuito do Gemini 2.5 Flash e uma arquitetura bem projetada, consegui lidar com tarefas complexas de conteúdo, vendas, segurança e operações. Se você tem interesse em implementar uma solução semelhante ou precisa de orientação em automação e IA, não deixe de visitar [https://www.educacionit.com](https://www.educacionit.com) para serviços de consultoria.
