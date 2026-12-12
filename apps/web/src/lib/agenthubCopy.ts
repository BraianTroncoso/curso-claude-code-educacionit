import type { Language } from '@/contexts/LanguageContext';

type Copy = Record<Language, string>;

/** Public identifiers of the live demo: the agent only answers from the authorised domains. */
export const AGENTHUB_URL = (process.env.NEXT_PUBLIC_AGENTHUB_URL?.trim() || 'https://agents.educacionit.com').replace(/\/$/, '');
export const AGENTHUB_AGENT_ID =
  process.env.NEXT_PUBLIC_AGENTHUB_AGENT_ID?.trim() || '61362cde-2ae1-403d-97a5-52011a7b7545';

export const AGENTHUB_SIGNUP_URL = `${AGENTHUB_URL}/registro?utm_source=educacionit_web&utm_medium=cta&utm_campaign=aaas_demo`;

export const AGENTHUB_HERO = {
  eyebrow: { es: 'EducacionIT AgentHub', en: 'EducacionIT AgentHub', pt: 'EducacionIT AgentHub' } as Copy,
  title: { es: 'Mirá cómo se arma un agente de IA,', en: 'See how an AI agent is built,', pt: 'Veja como se monta um agente de IA,' } as Copy,
  emphasis: { es: 'y probalo en vivo.', en: 'and try it live.', pt: 'e teste ao vivo.' } as Copy,
  subtitle: {
    es: 'Te contamos paso a paso cómo configuramos el Asistente de EducacionIT, el mismo que atiende en este sitio, con su conocimiento, su herramienta de cálculo y su base de datos. Al final de cada paso podés probar lo que se configuró.',
    en: 'We walk you through how we configured the EducacionIT Assistant, the same one that answers on this site, with its knowledge, its calculation tool and its database. After each step you can try what was configured.',
    pt: 'Mostramos passo a passo como configuramos o Assistente da EducacionIT, o mesmo que atende neste site, com seu conhecimento, sua ferramenta de cálculo e seu banco de dados. Ao final de cada etapa você pode testar o que foi configurado.',
  } as Copy,
  cta: { es: 'Probar el asistente de EducacionIT', en: 'Try the EducacionIT assistant', pt: 'Testar o assistente da EducacionIT' } as Copy,
  ctaSub: { es: 'En vivo · sin registrarte', en: 'Live · no sign-up', pt: 'Ao vivo · sem cadastro' } as Copy,
  tryCurrent: { es: 'Ver el asistente actual', en: 'See the current assistant', pt: 'Ver o assistente atual' } as Copy,
  signup: { es: 'Crear una cuenta de prueba', en: 'Create a trial account', pt: 'Criar uma conta de teste' } as Copy,
  poc: {
    es: 'Prueba de concepto: no cargues datos personales reales. El registro está limitado a una lista de correos.',
    en: 'Proof of concept: do not enter real personal data. Sign-up is limited to an allow-list.',
    pt: 'Prova de conceito: não insira dados pessoais reais. O cadastro está limitado a uma lista de e-mails.',
  } as Copy,
};

export const AGENTHUB_STATUS = {
  loading: { es: 'Cargando el asistente…', en: 'Loading the assistant…', pt: 'Carregando o assistente…' } as Copy,
  ready: { es: 'Listo: el asistente está abierto abajo a la izquierda.', en: 'Ready: the assistant is open at the bottom left.', pt: 'Pronto: o assistente está aberto no canto inferior esquerdo.' } as Copy,
  error: {
    es: 'No pudimos cargar el asistente ahora. Probá de nuevo en unos minutos.',
    en: 'We could not load the assistant right now. Please try again in a few minutes.',
    pt: 'Não conseguimos carregar o assistente agora. Tente novamente em alguns minutos.',
  } as Copy,
};

export const AGENTHUB_FLOW = {
  title: { es: 'El recorrido de cada pregunta', en: 'The path of every question', pt: 'O caminho de cada pergunta' } as Copy,
  nodes: [
    { es: 'Pregunta', en: 'Question', pt: 'Pergunta' },
    { es: 'Reglas', en: 'Rules', pt: 'Regras' },
    { es: 'Router', en: 'Router', pt: 'Router' },
    { es: 'Conocimiento · Herramienta · Datos', en: 'Knowledge · Tool · Data', pt: 'Conhecimento · Ferramenta · Dados' },
    { es: 'Respuesta', en: 'Answer', pt: 'Resposta' },
  ] as Copy[],
};

export interface AgentStep {
  tab: Copy;
  title: Copy;
  story: Copy;
  config: { label: Copy; value: Copy }[];
  code?: string;
  chips?: Copy[];
  prompt: Copy;
}

export const AGENTHUB_STEPS_TITLE = {
  eyebrow: { es: 'La historia en 8 pasos', en: 'The story in 8 steps', pt: 'A história em 8 passos' } as Copy,
  title: { es: 'De una hoja en blanco a un agente publicado', en: 'From a blank page to a published agent', pt: 'De uma folha em branco a um agente publicado' } as Copy,
  tryIt: { es: 'Probalo', en: 'Try it', pt: 'Teste' } as Copy,
  tryPrompt: { es: 'Pedile al asistente', en: 'Ask the assistant', pt: 'Peça ao assistente' } as Copy,
};

export const AGENTHUB_STEPS: AgentStep[] = [
  {
    tab: { es: 'Identidad', en: 'Identity', pt: 'Identidade' },
    title: { es: 'Primero decidimos quién es', en: 'First we decide who it is', pt: 'Primeiro decidimos quem ele é' },
    story: {
      es: 'Un agente empieza con un nombre, un rol y una voz. Tomamos las reglas del asistente que ya teníamos en n8n y las pasamos a las instrucciones del agente, para que no dependan del navegador.',
      en: 'An agent starts with a name, a role and a voice. We took the rules of the assistant we already had in n8n and moved them into the agent instructions, so they no longer depend on the browser.',
      pt: 'Um agente começa com um nome, um papel e uma voz. Pegamos as regras do assistente que já tínhamos no n8n e as transferimos para as instruções do agente, para que não dependam mais do navegador.',
    },
    config: [
      { label: { es: 'Nombre', en: 'Name', pt: 'Nome' }, value: { es: 'Asistente de EducacionIT', en: 'EducacionIT Assistant', pt: 'Assistente da EducacionIT' } },
      { label: { es: 'Rol', en: 'Role', pt: 'Papel' }, value: { es: 'Asistente técnico y comercial de EducacionIT', en: 'Technical and commercial assistant of EducacionIT', pt: 'Assistente técnico e comercial da EducacionIT' } },
      { label: { es: 'Tono', en: 'Tone', pt: 'Tom' }, value: { es: 'Profesional, técnico, claro y amable', en: 'Professional, technical, clear and friendly', pt: 'Profissional, técnico, claro e amigável' } },
      { label: { es: 'Idioma', en: 'Language', pt: 'Idioma' }, value: { es: 'El de la persona que escribe', en: 'The one the person writes in', pt: 'O idioma de quem escreve' } },
    ],
    prompt: { es: '¿Qué servicios ofrece EducacionIT?', en: 'What services does EducacionIT offer?', pt: 'Quais serviços a EducacionIT oferece?' },
  },
  {
    tab: { es: 'Reglas', en: 'Rules', pt: 'Regras' },
    title: { es: 'Después le ponemos límites', en: 'Then we set its limits', pt: 'Depois definimos seus limites' },
    story: {
      es: 'Un asistente público tiene que saber qué no hacer. Definimos los temas prohibidos, dos reglas que nunca se rompen y el mensaje con el que rechaza con amabilidad.',
      en: 'A public assistant has to know what not to do. We defined the forbidden topics, a few rules that are never broken and the message it uses to decline politely.',
      pt: 'Um assistente público precisa saber o que não fazer. Definimos os temas proibidos, regras que nunca são quebradas e a mensagem com a qual recusa educadamente.',
    },
    config: [
      { label: { es: 'Temas prohibidos', en: 'Forbidden topics', pt: 'Temas proibidos' }, value: { es: 'Clima, política, historia, chistes, programación ajena a los servicios', en: 'Weather, politics, history, jokes, programming unrelated to the services', pt: 'Clima, política, história, piadas, programação alheia aos serviços' } },
      { label: { es: 'Reglas estrictas', en: 'Strict rules', pt: 'Regras estritas' }, value: { es: 'No inventar información · No nombrar al equipo ni su tamaño', en: 'Never invent information · Never name the team or its size', pt: 'Nunca inventar informações · Nunca citar a equipe ou seu tamanho' } },
      { label: { es: 'Si se sale del tema', en: 'If it goes off-topic', pt: 'Se sair do tema' }, value: { es: 'Rechaza con un mensaje propio y vuelve a los servicios', en: 'Declines with its own message and goes back to the services', pt: 'Recusa com uma mensagem própria e volta aos serviços' } },
    ],
    prompt: { es: '¿Cómo está el clima hoy en Buenos Aires?', en: 'How is the weather in Buenos Aires today?', pt: 'Como está o clima hoje em Buenos Aires?' },
  },
  {
    tab: { es: 'Conocimiento', en: 'Knowledge', pt: 'Conhecimento' },
    title: { es: 'Le damos algo para leer', en: 'We give it something to read', pt: 'Damos algo para ele ler' },
    story: {
      es: 'Cargamos los 29 artículos técnicos del blog, los mismos que consultaba el agente de n8n. La plataforma los corta en fragmentos y busca los más parecidos antes de contestar.',
      en: 'We loaded the 29 technical blog articles, the same ones the n8n agent consulted. The platform splits them into fragments and looks up the closest ones before answering.',
      pt: 'Carregamos os 29 artigos técnicos do blog, os mesmos que o agente do n8n consultava. A plataforma os divide em fragmentos e busca os mais parecidos antes de responder.',
    },
    config: [
      { label: { es: 'Fuente', en: 'Source', pt: 'Fonte' }, value: { es: '29 artículos del blog (Markdown)', en: '29 blog articles (Markdown)', pt: '29 artigos do blog (Markdown)' } },
      { label: { es: 'Resultado', en: 'Result', pt: 'Resultado' }, value: { es: '233 fragmentos listos para consultar', en: '233 fragments ready to query', pt: '233 fragmentos prontos para consulta' } },
      { label: { es: 'Búsqueda', en: 'Search', pt: 'Busca' }, value: { es: 'Léxica y local, sin servicios externos', en: 'Lexical and local, no external services', pt: 'Léxica e local, sem serviços externos' } },
    ],
    prompt: { es: '¿Qué recomiendan para optimizar costos en BigQuery?', en: 'What do you recommend to reduce BigQuery costs?', pt: 'O que vocês recomendam para otimizar custos no BigQuery?' },
  },
  {
    tab: { es: 'Herramientas', en: 'Tools', pt: 'Ferramentas' },
    title: { es: 'Le damos algo para hacer', en: 'We give it something to do', pt: 'Damos algo para ele fazer' },
    story: {
      es: 'El cálculo del Impuesto a las Ganancias no puede inventarlo un modelo. Lo convertimos en una herramienta que el agente llama con los datos que le dio la persona, y que solo lee.',
      en: 'Income tax math cannot be made up by a model. We turned it into a tool the agent calls with the data the person gave, and that is read-only.',
      pt: 'O cálculo do Imposto de Renda não pode ser inventado por um modelo. Transformamos isso em uma ferramenta que o agente chama com os dados fornecidos pela pessoa, e que é somente leitura.',
    },
    config: [
      { label: { es: 'Servidor MCP', en: 'MCP server', pt: 'Servidor MCP' }, value: { es: 'educacionit (interno)', en: 'educacionit (internal)', pt: 'educacionit (interno)' } },
      { label: { es: 'Herramienta', en: 'Tool', pt: 'Ferramenta' }, value: { es: 'calcular_ganancias · solo lectura', en: 'calcular_ganancias · read-only', pt: 'calcular_ganancias · somente leitura' } },
      { label: { es: 'Quién calcula', en: 'Who computes', pt: 'Quem calcula' }, value: { es: 'La herramienta, con las escalas de enero-junio 2026', en: 'The tool, with the January-June 2026 brackets', pt: 'A ferramenta, com as faixas de janeiro-junho de 2026' } },
    ],
    code: '{ "sueldo_bruto_mensual": 4000000,\n  "hijos": 1, "conyuge": true }\n→ neto_mensual_estimado: 3280178',
    prompt: { es: 'Cobro 4.000.000 brutos por mes, tengo un hijo y cónyuge. ¿Cuánto me queda neto?', en: 'I earn 4,000,000 gross per month, with a child and a spouse. What is my net pay?', pt: 'Ganho 4.000.000 brutos por mês, tenho um filho e cônjuge. Quanto fica líquido?' },
  },
  {
    tab: { es: 'Datos', en: 'Data', pt: 'Dados' },
    title: { es: 'La conectamos a una base de datos real', en: 'We connect it to a real database', pt: 'Conectamos a um banco de dados real' },
    story: {
      es: 'Para que responda con datos del portfolio y de los packs, la conectamos a PostgreSQL con un usuario de solo lectura. El modelo propone la consulta y la plataforma la valida y la limita antes de ejecutarla.',
      en: 'So it can answer with portfolio and pack data, we connected it to PostgreSQL with a read-only user. The model proposes the query and the platform validates and limits it before running it.',
      pt: 'Para que responda com dados do portfólio e dos pacotes, conectamos ao PostgreSQL com um usuário somente leitura. O modelo propõe a consulta e a plataforma a valida e limita antes de executá-la.',
    },
    config: [
      { label: { es: 'Base', en: 'Database', pt: 'Banco' }, value: { es: 'PostgreSQL, usuario de solo lectura', en: 'PostgreSQL, read-only user', pt: 'PostgreSQL, usuário somente leitura' } },
      { label: { es: 'Tablas permitidas', en: 'Allowed tables', pt: 'Tabelas permitidas' }, value: { es: '18 de 59: portfolio, packs, blog e impuestos', en: '18 of 59: portfolio, packs, blog and taxes', pt: '18 de 59: portfólio, pacotes, blog e impostos' } },
      { label: { es: 'Queda afuera', en: 'Left out', pt: 'Fica de fora' }, value: { es: 'Contactos, alumnos, pagos y conversaciones', en: 'Contacts, students, payments and conversations', pt: 'Contatos, alunos, pagamentos e conversas' } },
      { label: { es: 'Límites', en: 'Limits', pt: 'Limites' }, value: { es: 'Solo SELECT, con tiempo y filas máximos', en: 'SELECT only, with time and row caps', pt: 'Somente SELECT, com tempo e linhas máximas' } },
    ],
    prompt: { es: '¿Qué packs de consultoría ofrecen?', en: 'What consulting packs do you offer?', pt: 'Quais pacotes de consultoria vocês oferecem?' },
  },
  {
    tab: { es: 'Apariencia', en: 'Look', pt: 'Aparência' },
    title: { es: 'Le damos la cara de la marca', en: 'We give it the brand look', pt: 'Damos a ele a cara da marca' },
    story: {
      es: 'Elegimos los colores de EducacionIT, un saludo corto y cuatro respuestas rápidas para empezar. Lo ubicamos abajo a la izquierda para que conviva con el asistente actual.',
      en: 'We picked the EducacionIT colors, a short greeting and four quick replies to get started. We placed it at the bottom left so it lives next to the current assistant.',
      pt: 'Escolhemos as cores da EducacionIT, uma saudação curta e quatro respostas rápidas para começar. Posicionamos no canto inferior esquerdo para conviver com o assistente atual.',
    },
    config: [
      { label: { es: 'Colores', en: 'Colors', pt: 'Cores' }, value: { es: 'Cian #0a2ff1 sobre fondo oscuro #070b12', en: 'Cyan #0a2ff1 on dark #070b12', pt: 'Ciano #0a2ff1 sobre fundo escuro #070b12' } },
      { label: { es: 'Posición', en: 'Position', pt: 'Posição' }, value: { es: 'Abajo a la izquierda', en: 'Bottom left', pt: 'Canto inferior esquerdo' } },
    ],
    chips: [
      { es: 'Calcular mi impuesto a las Ganancias', en: 'Calculate my income tax', pt: 'Calcular meu imposto de renda' },
      { es: '¿Qué servicios ofrecen?', en: 'What services do you offer?', pt: 'Quais serviços vocês oferecem?' },
      { es: 'Quiero automatizar un proceso', en: 'I want to automate a process', pt: 'Quero automatizar um processo' },
      { es: 'Contactar al equipo', en: 'Contact the team', pt: 'Falar com a equipe' },
    ],
    prompt: { es: 'Quiero automatizar un proceso', en: 'I want to automate a process', pt: 'Quero automatizar um processo' },
  },
  {
    tab: { es: 'Publicar', en: 'Publish', pt: 'Publicar' },
    title: { es: 'Lo publicamos con una línea', en: 'We publish it with one line', pt: 'Publicamos com uma linha' },
    story: {
      es: 'Autorizamos los dominios donde puede responder y copiamos un script de una línea. Desde cualquier otro sitio, el agente no responde.',
      en: 'We authorized the domains where it may answer and copied a one-line script. From any other site, the agent does not answer.',
      pt: 'Autorizamos os domínios onde ele pode responder e copiamos um script de uma linha. De qualquer outro site, o agente não responde.',
    },
    config: [
      { label: { es: 'Dominios', en: 'Domains', pt: 'Domínios' }, value: { es: 'www.educacionit.com, educacionit.com y las vistas previas', en: 'www.educacionit.com, educacionit.com and the previews', pt: 'www.educacionit.com, educacionit.com e as pré-visualizações' } },
      { label: { es: 'Peso del widget', en: 'Widget size', pt: 'Tamanho do widget' }, value: { es: '11,6 KB, aislado en Shadow DOM', en: '11.6 KB, isolated in Shadow DOM', pt: '11,6 KB, isolado em Shadow DOM' } },
    ],
    code: '<script src="https://agents.educacionit.com/widget/agent.js"\n        data-agent="<ID-DEL-AGENTE>" async></script>',
    prompt: { es: 'Hola, ¿qué podés hacer por mí?', en: 'Hi, what can you do for me?', pt: 'Olá, o que você pode fazer por mim?' },
  },
  {
    tab: { es: 'Probar y medir', en: 'Test and measure', pt: 'Testar e medir' },
    title: { es: 'Probamos, miramos y ajustamos', en: 'We test, look and tune', pt: 'Testamos, observamos e ajustamos' },
    story: {
      es: 'Cada conversación deja trazas paso a paso: qué decidió el router, qué fragmentos leyó, qué herramienta llamó. Con eso afinamos el agente y controlamos el gasto antes de cada llamada al modelo.',
      en: 'Every conversation leaves step-by-step traces: what the router decided, which fragments it read, which tool it called. With that we tune the agent and control spend before every model call.',
      pt: 'Cada conversa deixa rastros passo a passo: o que o router decidiu, quais fragmentos leu, qual ferramenta chamou. Com isso ajustamos o agente e controlamos o gasto antes de cada chamada ao modelo.',
    },
    config: [
      { label: { es: 'Trazas', en: 'Traces', pt: 'Rastros' }, value: { es: 'Router, conocimiento, herramienta y datos', en: 'Router, knowledge, tool and data', pt: 'Router, conhecimento, ferramenta e dados' } },
      { label: { es: 'Analítica', en: 'Analytics', pt: 'Analytics' }, value: { es: 'Conversaciones, resolución y temas más consultados', en: 'Conversations, resolution and most asked topics', pt: 'Conversas, resolução e temas mais consultados' } },
      { label: { es: 'Costos', en: 'Costs', pt: 'Custos' }, value: { es: 'Créditos y tope de gasto, con clave propia opcional', en: 'Credits and spend cap, with optional own key', pt: 'Créditos e teto de gasto, com chave própria opcional' } },
      { label: { es: 'Contactos', en: 'Contacts', pt: 'Contatos' }, value: { es: 'Derivados a una persona por correo', en: 'Handed to a person by email', pt: 'Encaminhados a uma pessoa por e-mail' } },
    ],
    prompt: { es: 'Quiero hablar con una persona del equipo', en: 'I want to talk to someone from the team', pt: 'Quero falar com alguém da equipe' },
  },
];

export const AGENTHUB_FINAL = {
  title: { es: 'Ya viste cómo se armó. Ahora probalo.', en: 'You saw how it was built. Now try it.', pt: 'Você já viu como foi montado. Agora teste.' } as Copy,
  text: {
    es: 'Pedile que calcule tu Ganancias, que busque en el blog o que te cuente qué packs ofrecemos.',
    en: 'Ask it to compute your income tax, search the blog or tell you which packs we offer.',
    pt: 'Peça para calcular seu imposto de renda, buscar no blog ou contar quais pacotes oferecemos.',
  } as Copy,
};

export const AGENTHUB_MORE_TABS = [
  { id: 'build', label: { es: 'Del flujo de n8n a la plataforma', en: 'From the n8n flow to the platform', pt: 'Do fluxo do n8n para a plataforma' } as Copy },
  { id: 'faq', label: { es: 'Preguntas frecuentes', en: 'FAQ', pt: 'Perguntas frequentes' } as Copy },
] as const;

export const AGENTHUB_BUILD = {
  title: { es: 'Del flujo de n8n a componentes de la plataforma', en: 'From the n8n flow to platform components', pt: 'Do fluxo do n8n para componentes da plataforma' } as Copy,
  from: { es: 'En n8n', en: 'In n8n', pt: 'No n8n' } as Copy,
  to: { es: 'En EducacionIT AgentHub', en: 'In EducacionIT AgentHub', pt: 'No EducacionIT AgentHub' } as Copy,
  rows: [
    { from: { es: 'Prompt de sistema armado por el sitio', en: 'System prompt built by the site', pt: 'Prompt de sistema montado pelo site' }, to: { es: 'Identidad, tono e instrucciones del agente', en: 'Agent identity, tone and instructions', pt: 'Identidade, tom e instruções do agente' } },
    { from: { es: 'Rechazo de temas ajenos dentro del prompt', en: 'Off-topic refusal inside the prompt', pt: 'Recusa de temas alheios dentro do prompt' }, to: { es: 'Reglas: temas prohibidos y mensaje de rechazo', en: 'Rules: forbidden topics and refusal message', pt: 'Regras: temas proibidos e mensagem de recusa' } },
    { from: { es: 'Detección de intención por palabras clave', en: 'Keyword intent detection', pt: 'Detecção de intenção por palavras-chave' }, to: { es: 'Router de intención con un modelo económico', en: 'Intent router with a low-cost model', pt: 'Router de intenção com um modelo econômico' } },
    { from: { es: 'RAG con embeddings y Supabase (29 artículos)', en: 'RAG with embeddings and Supabase (29 articles)', pt: 'RAG com embeddings e Supabase (29 artigos)' }, to: { es: 'Conocimiento: los mismos 29 artículos del blog', en: 'Knowledge: the same 29 blog articles', pt: 'Conhecimento: os mesmos 29 artigos do blog' } },
    { from: { es: 'Cálculo de Ganancias en un nodo de código', en: 'Income tax math in a code node', pt: 'Cálculo de imposto em um nó de código' }, to: { es: 'Servidor MCP con la herramienta calcular_ganancias', en: 'MCP server with the calcular_ganancias tool', pt: 'Servidor MCP com a ferramenta calcular_ganancias' } },
    { from: { es: 'Lectura de Supabase con nodos', en: 'Supabase reads with nodes', pt: 'Leitura do Supabase com nós' }, to: { es: 'Conector de base de datos de solo lectura', en: 'Read-only database connector', pt: 'Conector de banco de dados somente leitura' } },
    { from: { es: 'Alta del lead en Supabase y correo de aviso', en: 'Lead saved in Supabase plus alert email', pt: 'Lead salvo no Supabase e e-mail de aviso' }, to: { es: 'Contactos y derivación por correo', en: 'Contacts and email hand-over', pt: 'Contatos e encaminhamento por e-mail' } },
    { from: { es: 'Modelo fijo en Hugging Face', en: 'Fixed model on Hugging Face', pt: 'Modelo fixo no Hugging Face' }, to: { es: 'Modelo configurable por plataforma o con clave propia', en: 'Model set per platform or with your own key', pt: 'Modelo configurável pela plataforma ou com chave própria' } },
  ],
};

export const AGENTHUB_FAQ = [
  {
    q: { es: '¿Es un producto terminado?', en: 'Is it a finished product?', pt: 'É um produto finalizado?' } as Copy,
    a: { es: 'Es una prueba de concepto pública. Los precios y planes están por confirmarse y los cobros son simulados.', en: 'It is a public proof of concept. Pricing and plans are still to be confirmed and payments are simulated.', pt: 'É uma prova de conceito pública. Preços e planos ainda estão por confirmar e as cobranças são simuladas.' } as Copy,
  },
  {
    q: { es: '¿Qué datos guarda el chat?', en: 'What data does the chat store?', pt: 'Quais dados o chat armazena?' } as Copy,
    a: { es: 'Las conversaciones se guardan para mostrar la analítica. No cargues datos personales reales durante la prueba.', en: 'Conversations are stored to show analytics. Do not enter real personal data during the trial.', pt: 'As conversas são armazenadas para exibir os analytics. Não insira dados pessoais reais durante o teste.' } as Copy,
  },
  {
    q: { es: '¿El asistente actual del sitio cambia?', en: 'Does the current site assistant change?', pt: 'O assistente atual do site muda?' } as Copy,
    a: { es: 'No. Sigue funcionando sobre n8n; esta versión corre en paralelo para comparar.', en: 'No. It keeps running on n8n; this version runs alongside it for comparison.', pt: 'Não. Continua funcionando sobre o n8n; esta versão roda em paralelo para comparação.' } as Copy,
  },
  {
    q: { es: '¿Puede ver todos los datos de la base?', en: 'Can it see all the data in the database?', pt: 'Ele pode ver todos os dados do banco?' } as Copy,
    a: { es: 'No. Usa un usuario de solo lectura que solo accede a 18 tablas públicas del sitio; los contactos, alumnos y pagos quedan fuera.', en: 'No. It uses a read-only user with access to 18 public site tables only; contacts, students and payments are left out.', pt: 'Não. Usa um usuário somente leitura que acessa apenas 18 tabelas públicas do site; contatos, alunos e pagamentos ficam de fora.' } as Copy,
  },
];

export const AGENTHUB_MOCK = {
  title: { es: 'De una consulta al próximo paso.', en: 'From a question to the next step.', pt: 'De uma pergunta ao próximo passo.' } as Copy,
  label: { es: 'Ejemplo ilustrativo', en: 'Illustrative example', pt: 'Exemplo ilustrativo' } as Copy,
  user: { es: '¿Qué proceso de mi equipo conviene automatizar primero?', en: 'Which process should my team automate first?', pt: 'Qual processo da minha equipe vale automatizar primeiro?' } as Copy,
  context: { es: 'Conocimiento del sitio', en: 'Site knowledge', pt: 'Conhecimento do site' } as Copy,
  tools: { es: 'Herramientas disponibles', en: 'Available tools', pt: 'Ferramentas disponíveis' } as Copy,
  bot: { es: 'Contame qué tarea se repite, qué herramientas usás y dónde se demora tu equipo. Empecemos por ahí.', en: 'Tell me which task repeats, which tools you use and where your team gets held up. Let’s start there.', pt: 'Me conta qual tarefa se repete, quais ferramentas você usa e onde sua equipe trava. Vamos começar por aí.' } as Copy,
};
