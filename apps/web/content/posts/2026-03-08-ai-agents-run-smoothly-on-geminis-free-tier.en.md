---
title: "Running a Tech Agency on AI Agents, Entirely on Gemini's Free Tier"
excerpt: "A solo developer in Taiwan automated content, sales, security, and operations for a tech agency using four AI agents running on Gemini 2.5 Flash's free tier, for $0/month in LLM costs."
---

## Automating a Tech Agency with AI Agents on Gemini's Free Tier

### Introduction

In today's world, automation and artificial intelligence (AI) are crucial tools for optimizing processes and cutting costs. As a solo developer in Taiwan, I've managed to fully automate my tech agency using four AI agents that handle content, sales, security, and operations. All of this runs on Gemini 2.5 Flash's free tier, which lets me keep my monthly LLM (language model) spend at $0.

### System Architecture

#### Main Components

1. **AI Agents**: Four agents built with OpenClaw, an open-source AI agent platform.
2. **Execution Environment**: Windows Subsystem for Linux 2 (WSL2) on my local machine, managed with systemd timers.
3. **Infrastructure**: Vercel (hobby tier) and Firebase (free tier) for hosting and the database.
4. **APIs and Services**: Telegram Bot, Resend, Jina Reader for specific tasks like sending messages and reading web content.

### Daily Operation of the Agents

#### Social Content Generation

- **Process**:
  1. **Initial Generation**: The agents generate 8 social posts a day for different platforms.
  2. **Self-review**: Each post is reviewed by the same agent to ensure its quality.
  3. **Rewrite if Necessary**: If the quality score is low, the agent rewrites the post until it reaches an acceptable standard.

- **Example Code**:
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

#### Sales Lead Handling

- **Process**:
  1. **Lead Identification**: The agents scan potential lead sources.
  2. **Lead Qualification**: Each lead is scored against predefined criteria.
  3. **Follow-up and Conversion**: Qualified leads are followed up on and converted into clients.

- **Example Code**:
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

#### Security Scanning

- **Process**:
  1. **Vulnerability Analysis**: The agents regularly analyze the code and its dependencies to identify vulnerabilities.
  2. **Report Generation**: Detailed security reports are generated.
  3. **Corrective Actions**: The actions needed to mitigate vulnerabilities are applied automatically.

- **Example Code**:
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

#### Operations

- **Process**:
  1. **System Monitoring**: The agents continuously monitor the system's state.
  2. **Preventive Maintenance**: Preventive maintenance tasks are carried out.
  3. **Incident Response**: In the event of incidents, automatic response protocols are triggered.

- **Example Code**:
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

### Token Optimization

To maximize efficiency and minimize token usage, I've implemented an optimization strategy:

1. **Reading Local Files**: The agents read local intelligence files in Markdown format, which doesn't consume tokens.
2. **Focused Prompts**: Each LLM request includes a focused prompt with all the necessary context.
3. **Concise Responses**: Agent responses are processed and acted on immediately, avoiding long conversations.

- **Example Code**:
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

### Research Pipeline

The research pipeline, which gathers news and web content, doesn't consume any LLM tokens. I use RSS feeds, HN (Hacker News), and web scraping, together with Jina Reader, to pull in relevant information.

- **Example Code**:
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

### Results and Statistics

- **Automated Threads Accounts**: 27 accounts, 12K+ followers, 3.3M+ views.
- **Timers and Scripts**: 25 systemd timers, 62 scripts, 19 intelligence files.
- **RPD Utilization**: 7% (105/1,500) — 93% of capacity remaining.
- **Monthly Cost**: $0 on LLMs + ~$5 on infrastructure (Vercel hobby + Firebase free).

### Problems and Lessons Learned

- **Unexpected Billing**: I created an API key from a billing-enabled GCP project instead of AI Studio, which resulted in a $127 bill in 7 days. The lesson is to always create API keys directly from AI Studio.
- **Engagement Loop Bug**: A bug in the engagement loop caused every post to be iterated instead of just the top N, burning through 800 RPD in a single day and starving other tasks of resources.
- **Telegram Updates Conflict**: Telegram health checks were calling `getUpdates`, which conflicted with the long-polling gateway, resulting in 18 duplicate messages in 3 minutes.

### Conclusion

Automating with AI agents has let my tech agency run efficiently at a minimal cost. By leveraging Gemini 2.5 Flash's free tier and a well-designed architecture, I've been able to handle complex content, sales, security, and operations tasks. If you're interested in implementing a similar solution or need advice on automation and AI, feel free to visit [https://www.educacionit.com](https://www.educacionit.com) for consulting services.
