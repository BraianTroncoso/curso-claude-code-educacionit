import Link from 'next/link';
import { ArrowRight, Gauge, GitBranch, History, Layers, Paperclip, Plug, PlugZap, Scale, SplitSquareHorizontal, Terminal, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import ContextBackLink from '@/components/shared/ContextBackLink';
import CopyCommand from '@/components/recursos/CopyCommand';
import { localizePath } from '@/lib/i18n-routes';
import type { Language } from '@/contexts/LanguageContext';

const IMG = '/images/ia-router';
const REPO = 'https://github.com/BraianTroncoso/ia-suscription-router';

type Pair = { es: string; en: string; pt: string };

const FAQ: { question: Pair; answer: Pair }[] = [
  {
    question: { es: '¿Cuesta algo?', en: 'Does it cost anything?', pt: 'Custa algo?' },
    answer: {
      es: 'No. ia-router es software gratuito y de código abierto (Apache-2.0). Usás tus propias suscripciones de Claude, Codex y Antigravity; el router no agrega ningún costo.',
      en: 'No. ia-router is free, open-source software (Apache-2.0). You use your own Claude, Codex and Antigravity subscriptions; the router adds no cost.',
      pt: 'Não. O ia-router é um software gratuito e de código aberto (Apache-2.0). Você usa suas próprias assinaturas de Claude, Codex e Antigravity; o router não adiciona nenhum custo.',
    },
  },
  {
    question: { es: '¿Mis prompts pasan por algún servidor tuyo?', en: 'Do my prompts go through any of your servers?', pt: 'Meus prompts passam por algum servidor seu?' },
    answer: {
      es: 'No. Cada tarea se ejecuta en el CLI oficial que ya tenés logueado. El router solo lee páginas públicas de Arena y, si activás la clave gratuita, consulta la API de Artificial Analysis. El log de uso no guarda tus prompts; las conversaciones guardadas para retomarlas sí, pero solo en tu máquina, con permisos solo para vos, y podés apagarlas o borrarlas.',
      en: 'No. Each task runs in the official CLI you are already logged into. The router only reads public Arena pages and, if you turn on the free key, queries the Artificial Analysis API. The usage log does not store your prompts; the saved conversations you can resume do, but only on your machine, readable just by you, and you can turn them off or delete them.',
      pt: 'Não. Cada tarefa é executada no CLI oficial em que você já está logado. O router só lê páginas públicas do Arena e, se você ativar a chave gratuita, consulta a API da Artificial Analysis. O log de uso não guarda seus prompts; as conversas salvas para retomar sim, mas só na sua máquina, com permissões apenas para você, e você pode desativá-las ou excluí-las.',
    },
  },
  {
    question: { es: '¿En qué sistemas operativos funciona?', en: 'Which operating systems does it run on?', pt: 'Em quais sistemas operacionais funciona?' },
    answer: {
      es: 'En macOS y Linux, y en Windows a través de WSL 2 (el Linux que trae Windows). En Windows se instala una vez WSL con wsl --install -d Ubuntu y, dentro de Ubuntu, se siguen los pasos de Linux; los CLIs oficiales (claude, codex, agy) también se instalan dentro de WSL. Abajo están los pasos de cada sistema.',
      en: 'On macOS and Linux, and on Windows through WSL 2 (the Linux that ships with Windows). On Windows you install WSL once with wsl --install -d Ubuntu and, inside Ubuntu, follow the Linux steps; the official CLIs (claude, codex, agy) are installed inside WSL as well. The steps for each system are below.',
      pt: 'No macOS e no Linux, e no Windows através do WSL 2 (o Linux que vem com o Windows). No Windows você instala o WSL uma vez com wsl --install -d Ubuntu e, dentro do Ubuntu, segue os passos do Linux; os CLIs oficiais (claude, codex, agy) também são instalados dentro do WSL. Abaixo estão os passos de cada sistema.',
    },
  },
  {
    question: { es: '¿Lo instalo con Homebrew o con pip?', en: 'Should I install it with Homebrew or pip?', pt: 'Instalo com Homebrew ou com pip?' },
    answer: {
      es: 'Si usás macOS con Homebrew, brew install BraianTroncoso/tap/ia-router es lo más simple. En Linux y en Windows (WSL), pipx install ia-router. Los dos instalan el mismo programa y se actualizan y desinstalan de forma independiente.',
      en: 'If you use macOS with Homebrew, brew install BraianTroncoso/tap/ia-router is the simplest. On Linux and on Windows (WSL), pipx install ia-router. Both install the same program and are updated and uninstalled independently.',
      pt: 'Se você usa macOS com Homebrew, brew install BraianTroncoso/tap/ia-router é o mais simples. No Linux e no Windows (WSL), pipx install ia-router. Os dois instalam o mesmo programa e são atualizados e desinstalados de forma independente.',
    },
  },
  {
    question: { es: '¿Qué modelos soporta?', en: 'Which models does it support?', pt: 'Quais modelos ele suporta?' },
    answer: {
      es: 'Los tres CLIs oficiales: claude (Claude Code), codex (OpenAI Codex) y agy (Antigravity, de Google). Alcanza con tener uno instalado, aunque reparte mejor con varios. Se pueden agregar otros editando un archivo de configuración.',
      en: 'The three official CLIs: claude (Claude Code), codex (OpenAI Codex) and agy (Antigravity, from Google). One installed is enough, although it splits work better with several. Others can be added by editing a configuration file.',
      pt: 'Os três CLIs oficiais: claude (Claude Code), codex (OpenAI Codex) e agy (Antigravity, do Google). Basta ter um instalado, embora reparta melhor com vários. É possível adicionar outros editando um arquivo de configuração.',
    },
  },
  {
    question: { es: '¿Qué tan confiables son las métricas?', en: 'How reliable are the metrics?', pt: 'Quão confiáveis são as métricas?' },
    answer: {
      es: 'La precisión sale de Arena (preferencia humana en comparaciones a ciegas, con control de estilo y margen de error) y, con clave, de benchmarks con respuesta correcta de Artificial Analysis. Las diferencias que caen dentro del margen de error no premian a nadie, y cada puntaje muestra sus fuentes.',
      en: 'Accuracy comes from Arena (human preference in blind comparisons, with style control and a margin of error) and, with a key, from correct-answer benchmarks by Artificial Analysis. Differences that fall within the margin of error reward nobody, and every score shows its sources.',
      pt: 'A precisão vem do Arena (preferência humana em comparações às ciegas, com controle de estilo e margem de erro) e, com chave, de benchmarks com resposta correta da Artificial Analysis. As diferenças que ficam dentro da margem de erro não premiam ninguém, e cada pontuação mostra suas fontes.',
    },
  },
  {
    question: { es: '¿Cómo se mantienen al día?', en: 'How are they kept up to date?', pt: 'Como elas se mantêm atualizadas?' },
    answer: {
      es: 'El software trae incluida la última foto de Arena, así que funciona sin red. Al iniciar, si las métricas tienen más de 7 días, te ofrece actualizarlas y te muestra cada paso y qué cambió en el ruteo. Nada se consulta sin que lo pidas.',
      en: 'The software ships with the latest Arena snapshot, so it works offline. On startup, if the metrics are more than 7 days old, it offers to update them and shows you every step and what changed in the routing. Nothing is queried unless you ask.',
      pt: 'O software já vem com a última foto do Arena, então funciona sem rede. Ao iniciar, se as métricas tiverem mais de 7 dias, ele oferece atualizá-las e mostra cada passo e o que mudou no roteamento. Nada é consultado sem que você peça.',
    },
  },
  {
    question: { es: '¿Qué pasa si no tengo instalados los tres CLIs?', en: 'What if I do not have all three CLIs installed?', pt: 'E se eu não tiver os três CLIs instalados?' },
    answer: {
      es: 'Funciona con uno solo, aunque todo irá a ese modelo. La primera vez que abrís el chat, si falta algún CLI o no iniciaste sesión, te muestra una tabla y el paso exacto para cada uno (instalar e iniciar sesión). Podés repetirlo cuando quieras con /setup o con ia-router setup, y opcionalmente verificar las sesiones (una consulta mínima por CLI, siempre preguntando antes). El router no instala nada ni inicia sesión por vos.',
      en: 'It works with just one, although everything will go to that model. The first time you open the chat, if a CLI is missing or you are not logged in, it shows a table and the exact step for each one (install and log in). You can repeat it any time with /setup or ia-router setup, and optionally check the logins (one minimal query per CLI, always asking first). The router installs nothing and never logs in for you.',
      pt: 'Funciona com apenas um, embora tudo vá para esse modelo. Na primeira vez que você abrir o chat, se faltar algum CLI ou você não tiver feito login, ele mostra uma tabela e o passo exato para cada um (instalar e fazer login). Você pode repetir isso quando quiser com /setup ou com ia-router setup, e opcionalmente verificar os logins (uma consulta mínima por CLI, sempre perguntando antes). O router não instala nada nem faz login por você.',
    },
  },
  {
    question: { es: '¿Hay una interfaz gráfica o solo terminal?', en: 'Is there a graphical interface, or only the terminal?', pt: 'Existe uma interface gráfica ou só terminal?' },
    answer: {
      es: 'Las dos. Con ia-router ui se abre una pestaña del navegador con la misma identidad que la terminal: chat con respuestas en vivo, adjuntos, comparar modelos, vista previa del ruteo, puntajes, prioridades, métricas, uso y un administrador de conectores. Todo lo que hace el CLI se puede hacer ahí y al revés. Corre solo en tu máquina (127.0.0.1) y cada pedido necesita un token aleatorio; no hay nada que instalar ni dependencias nuevas.',
      en: 'Both. ia-router ui opens a browser tab with the same identity as the terminal: chat with live answers, attachments, compare models, a routing preview, scores, priorities, metrics, usage and a connector manager. Everything the CLI does can be done there and the other way round. It runs only on your machine (127.0.0.1) and every request needs a random token; there is nothing to install and no new dependencies.',
      pt: 'As duas. Com ia-router ui abre-se uma aba do navegador com a mesma identidade do terminal: chat com respostas em tempo real, anexos, comparar modelos, pré-visualização do roteamento, pontuações, prioridades, métricas, uso e um gerenciador de conectores. Tudo o que o CLI faz pode ser feito ali e vice-versa. Roda apenas na sua máquina (127.0.0.1) e cada pedido precisa de um token aleatório; não há nada para instalar nem dependências novas.',
    },
  },
  {
    question: { es: '¿Qué son los conectores y es seguro darle acceso a mi mail?', en: 'What are connectors, and is it safe to give it access to my email?', pt: 'O que são os conectores e é seguro dar acesso ao meu e-mail?' },
    answer: {
      es: 'Los conectores son servidores MCP (Gmail, Calendar, Slack, GitHub…) que el router le da a cualquier modelo. Cada servidor hace su propio login: el router nunca toca tus tokens. Por defecto pueden leer y escribir, así que un modelo podría enviar un mail si se lo pedís; podés ocultar herramientas con listas allow/deny o apagarlos con /connectors off. Cada llamada queda en un log local sin argumentos ni resultados.',
      en: 'Connectors are MCP servers (Gmail, Calendar, Slack, GitHub…) that the router hands to any model. Each server does its own login: the router never touches your tokens. By default they can read and write, so a model could send an email if you ask it to; you can hide tools with allow/deny lists or turn them off with /connectors off. Every call is recorded in a local log without arguments or results.',
      pt: 'Os conectores são servidores MCP (Gmail, Calendar, Slack, GitHub…) que o router dá a qualquer modelo. Cada servidor faz seu próprio login: o router nunca toca nos seus tokens. Por padrão eles podem ler e escrever, então um modelo poderia enviar um e-mail se você pedir; você pode ocultar ferramentas com listas allow/deny ou desativá-los com /connectors off. Cada chamada fica registrada em um log local sem argumentos nem resultados.',
    },
  },
  {
    question: { es: '¿Está en inglés o en español?', en: 'Is it in English or Spanish?', pt: 'Está em inglês ou em espanhol?' },
    answer: {
      es: 'La interfaz y la documentación del programa están en inglés. El clasificador de tareas entiende tareas escritas en inglés y en español.',
      en: 'The interface and the documentation of the program are in English. The task classifier understands tasks written in English and in Spanish.',
      pt: 'A interface e a documentação do programa estão em inglês. O classificador de tarefas entende tarefas escritas em inglês e em espanhol.',
    },
  },
];

/** FAQ in one language, for the JSON-LD of each route. */
export function getIarFaq(lang: Language): { question: string; answer: string }[] {
  return FAQ.map(({ question, answer }) => ({ question: question[lang], answer: answer[lang] }));
}

const USE_CASES: { icon: React.ReactNode; title: Pair; text: Pair }[] = [
  {
    icon: <GitBranch size={20} aria-hidden="true" />,
    title: { es: 'Desarrollo diario con varias suscripciones', en: 'Daily development with several subscriptions', pt: 'Desenvolvimento diário com várias assinaturas' },
    text: {
      es: 'El código va al modelo más preciso según Arena y los benchmarks de coding; las tareas rápidas, al más veloz. Dejás de decidir por costumbre.',
      en: 'Code goes to the most accurate model according to Arena and the coding benchmarks; quick tasks go to the fastest one. You stop deciding out of habit.',
      pt: 'O código vai para o modelo mais preciso segundo o Arena e os benchmarks de coding; as tarefas rápidas, para o mais veloz. Você deixa de decidir por costume.',
    },
  },
  {
    icon: <Wallet size={20} aria-hidden="true" />,
    title: { es: 'Cuidar la cuota', en: 'Looking after your quota', pt: 'Cuidar da cota' },
    text: {
      es: 'Para tareas repetitivas priorizás costo. El router reparte para que no se agote siempre el mismo modelo mientras los otros sobran.',
      en: 'For repetitive tasks you prioritize cost. The router spreads the work so the same model does not always run out while the others sit idle.',
      pt: 'Para tarefas repetitivas você prioriza custo. O router distribui o trabalho para que não se esgote sempre o mesmo modelo enquanto os outros ficam de sobra.',
    },
  },
  {
    icon: <Paperclip size={20} aria-hidden="true" />,
    title: { es: 'Analizar archivos', en: 'Analyzing files', pt: 'Analisar arquivos' },
    text: {
      es: 'Arrastrás código, imágenes o PDF a la terminal. El texto se anexa como contexto; imágenes y PDF van solo a los modelos que pueden abrirlos.',
      en: 'You drag code, images or PDFs onto the terminal. Text is appended as context; images and PDFs go only to the models that can open them.',
      pt: 'Você arrasta código, imagens ou PDF para o terminal. O texto é anexado como contexto; imagens e PDF vão só para os modelos que conseguem abri-los.',
    },
  },
  {
    icon: <Layers size={20} aria-hidden="true" />,
    title: { es: 'Documentos largos', en: 'Long documents', pt: 'Documentos longos' },
    text: {
      es: 'Para contexto largo mira métricas específicas (razonamiento sobre contexto largo y consultas largas de Arena), no el promedio general.',
      en: 'For long context it looks at specific metrics (long-context reasoning and Arena long queries), not the overall average.',
      pt: 'Para contexto longo ele olha métricas específicas (raciocínio sobre contexto longo e consultas longas do Arena), não a média geral.',
    },
  },
  {
    icon: <Plug size={20} aria-hidden="true" />,
    title: { es: 'Conectar tus apps (Gmail, Calendar…)', en: 'Connecting your apps (Gmail, Calendar…)', pt: 'Conectar seus apps (Gmail, Calendar…)' },
    text: {
      es: 'Registrás servidores MCP una vez y cualquier modelo los usa: resumir los mails del día, agendar un bloque en el calendario, consultar tu CRM.',
      en: 'You register MCP servers once and any model uses them: summarize today’s emails, book a block on your calendar, query your CRM.',
      pt: 'Você registra servidores MCP uma vez e qualquer modelo os usa: resumir os e-mails do dia, agendar um bloco no calendário, consultar seu CRM.',
    },
  },
  {
    icon: <Terminal size={20} aria-hidden="true" />,
    title: { es: 'Scripts y pipes', en: 'Scripts and pipes', pt: 'Scripts e pipes' },
    text: {
      es: 'cat error.log | ia-router ask "¿qué falla?" --json: entrada por pipe y una salida JSON con el modelo, los tokens y el costo estimado, lista para shell, cron o CI.',
      en: 'cat error.log | ia-router ask "what is wrong?" --json: piped input and a JSON result with the model, tokens and estimated cost, ready for shell, cron or CI.',
      pt: 'cat error.log | ia-router ask "o que está errado?" --json: entrada via pipe e uma saída JSON com o modelo, os tokens e o custo estimado, pronta para shell, cron ou CI.',
    },
  },
  {
    icon: <SplitSquareHorizontal size={20} aria-hidden="true" />,
    title: { es: 'Comparar dos modelos', en: 'Comparing two models', pt: 'Comparar dois modelos' },
    text: {
      es: 'ask --compare corre la misma tarea en dos modelos y muestra ambas respuestas con tiempo y costo. Siempre explícito, porque gasta cuota en cada uno.',
      en: 'ask --compare runs the same task on two models and shows both answers with time and cost. Always explicit, because it spends quota on each.',
      pt: 'ask --compare executa a mesma tarefa em dois modelos e mostra ambas as respostas com tempo e custo. Sempre explícito, porque gasta cota em cada um.',
    },
  },
  {
    icon: <Gauge size={20} aria-hidden="true" />,
    title: { es: 'Medir tu cuota', en: 'Watching your quota', pt: 'Medir sua cota' },
    text: {
      es: 'ia-router usage muestra tokens y costo estimado por modelo y qué tan cerca estás del límite que ya alcanzaste. No inventa límites: los aprende de tu propio historial.',
      en: 'ia-router usage shows tokens and estimated cost per model and how close you are to the limit you already hit. It invents no limits: it learns them from your own history.',
      pt: 'ia-router usage mostra tokens e custo estimado por modelo e o quão perto você está do limite que já alcançou. Não inventa limites: ele os aprende do seu próprio histórico.',
    },
  },
  {
    icon: <History size={20} aria-hidden="true" />,
    title: { es: 'Retomar conversaciones', en: 'Resuming conversations', pt: 'Retomar conversas' },
    text: {
      es: 'ia-router --continue retoma la última conversación. Se guardan solo en tu máquina y podés apagarlo o borrarlas.',
      en: 'ia-router --continue resumes the last conversation. They are stored only on your machine and you can turn it off or delete them.',
      pt: 'ia-router --continue retoma a última conversa. Elas são guardadas somente na sua máquina e você pode desativar isso ou excluí-las.',
    },
  },
  {
    icon: <PlugZap size={20} aria-hidden="true" />,
    title: { es: 'Delegar desde Claude Code', en: 'Delegating from Claude Code', pt: 'Delegar a partir do Claude Code' },
    text: {
      es: 'Se registra como servidor MCP: Claude Code puede pedirle al router que mande una subtarea al modelo que mejor encaja.',
      en: 'It registers as an MCP server: Claude Code can ask the router to send a subtask to the model that fits best.',
      pt: 'Ele se registra como servidor MCP: o Claude Code pode pedir ao router que envie uma subtarefa ao modelo que encaixa melhor.',
    },
  },
  {
    icon: <Scale size={20} aria-hidden="true" />,
    title: { es: 'Equipos que evalúan modelos', en: 'Teams evaluating models', pt: 'Equipes que avaliam modelos' },
    text: {
      es: 'Un criterio objetivo, reproducible y con fuentes citadas para decidir qué modelo usar, en lugar de opiniones.',
      en: 'An objective, reproducible criterion with cited sources to decide which model to use, instead of opinions.',
      pt: 'Um critério objetivo, reprodutível e com fontes citadas para decidir qual modelo usar, em vez de opiniões.',
    },
  },
];

const TRUST: [Pair, Pair][] = [
  [
    { es: 'Tus CLIs oficiales, tu login', en: 'Your official CLIs, your login', pt: 'Seus CLIs oficiais, seu login' },
    { es: 'No toca tokens OAuth: cada CLI usa su propia sesión y su propia suscripción.', en: 'It never touches OAuth tokens: each CLI uses its own session and its own subscription.', pt: 'Não toca em tokens OAuth: cada CLI usa sua própria sessão e sua própria assinatura.' },
  ],
  [
    { es: 'Sin «permitir todo»', en: 'No “allow everything”', pt: 'Sem "permitir tudo"' },
    { es: 'Nunca activa flags que desactiven los permisos de los CLIs.', en: 'It never turns on flags that disable the CLIs’ permissions.', pt: 'Nunca ativa flags que desativem as permissões dos CLIs.' },
  ],
  [
    { es: 'Datos con fuente', en: 'Data with sources', pt: 'Dados com fonte' },
    { es: 'Arena (CC BY 4.0) y Artificial Analysis, con atribución y fecha en cada pantalla.', en: 'Arena (CC BY 4.0) and Artificial Analysis, with attribution and date on every screen.', pt: 'Arena (CC BY 4.0) e Artificial Analysis, com atribuição e data em cada tela.' },
  ],
  [
    { es: 'Sin dependencias', en: 'No dependencies', pt: 'Sem dependências' },
    { es: 'Solo la librería estándar de Python (3.9 o superior). Instalación liviana.', en: 'Only the Python standard library (3.9 or higher). A lightweight install.', pt: 'Apenas a biblioteca padrão do Python (3.9 ou superior). Instalação leve.' },
  ],
  [
    { es: 'Funciona sin red', en: 'Works offline', pt: 'Funciona sem rede' },
    { es: 'Trae la última foto de Arena incluida; actualizar es opcional y visible.', en: 'It ships with the latest Arena snapshot; updating is optional and visible.', pt: 'Já vem com a última foto do Arena incluída; atualizar é opcional e visível.' },
  ],
  [
    { es: 'Open source', en: 'Open source', pt: 'Código aberto' },
    { es: 'Código público en GitHub bajo Apache-2.0: lo usás y lo modificás, conservando la atribución al autor.', en: 'Public code on GitHub under Apache-2.0: use it and modify it, keeping the attribution to the author.', pt: 'Código público no GitHub sob Apache-2.0: você o usa e modifica, mantendo a atribuição ao autor.' },
  ],
];

function Shot({ file, alt, w, h, caption, priority = false, zoom = false }: { file: string; alt: string; w: number; h: number; caption: string; priority?: boolean; zoom?: boolean }) {
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${IMG}/${file}`} alt={alt} width={w} height={h} loading={priority ? 'eager' : 'lazy'} decoding="async" />
  );
  return (
    <figure className="signal-iar-shot">
      {zoom ? (
        <a href={`${IMG}/${file}`} target="_blank" rel="noopener noreferrer" aria-label={`${alt} (${caption})`} title="Open full size">
          {image}
        </a>
      ) : image}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/**
 * The ia-router landing page in one language. The Spanish and English routes render the same
 * structure, so a change to the layout lands in both; only the copy differs.
 * The program's own interface is in English, so the screenshots are shared by both languages.
 */
export default function IaRouterPage({ lang }: { lang: Language }) {
  const t = <T,>(es: T, en: T): T => (lang === 'es' ? es : en);
  const servicesHref = localizePath('/servicios/', lang);

  return (
    <>
      <header className="signal-offer-hero signal-iar-hero">
        <div>
          <ContextBackLink href="/recursos/" label={t('Volver a recursos', 'Back to resources')} />
          <span className="signal-eyebrow">{t('Recursos · herramienta de línea de comandos', 'Resources · command-line tool')}</span>
          <h1>
            {t('Tus suscripciones de IA, ', 'Your AI subscriptions, ')}
            <em>{t('ruteadas con datos.', 'routed with data.')}</em>
          </h1>
          <p>
            {t(
              'ia-router manda cada tarea al modelo que mejor rinde en ese tipo de trabajo (Claude, Codex o Gemini) según métricas objetivas de Arena y Artificial Analysis, y no según la corazonada del día. Corre sobre los CLIs oficiales y tus propias suscripciones.',
              'ia-router sends each task to the model that performs best at that kind of work (Claude, Codex or Gemini) based on objective metrics from Arena and Artificial Analysis, not on the hunch of the day. It runs on the official CLIs and your own subscriptions.',
            )}
          </p>
          <div className="signal-iar-actions">
            <a className="signal-offer-button" href="#instalar" data-analytics="iar_cta_install">
              {t('Instalar', 'Install')} <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="signal-button signal-button--secondary" href="#como-funciona" data-analytics="iar_cta_how">
              {t('Ver cómo decide', 'See how it decides')}
            </a>
          </div>
          <nav className="signal-iar-subnav" aria-label={t('En esta página', 'On this page')}>
            <a href="#como-funciona">{t('Cómo funciona', 'How it works')}</a>
            <a href="#casos">{t('Casos de uso', 'Use cases')}</a>
            <a href="#prioridades">{t('Prioridades', 'Priorities')}</a>
            <a href="#conectores">{t('Conectores', 'Connectors')}</a>
            <a href="#instalar">{t('Instalar', 'Install')}</a>
            <a href="#faq">{t('Preguntas', 'Questions')}</a>
          </nav>
        </div>
        <aside>
          <span>{t('Instalación en una línea', 'One-line install')}</span>
          <h2>{t('Probalo en tu terminal', 'Try it in your terminal')}</h2>
          <CopyCommand lang={lang} command="brew install BraianTroncoso/tap/ia-router" label="Homebrew" />
          <CopyCommand lang={lang} command="pipx install ia-router" label="pip" />
          <p>
            <ShieldCheck size={15} aria-hidden="true" />
            <span>
              {t('Python 3.9+ · Apache-2.0 · sin dependencias · ', 'Python 3.9+ · Apache-2.0 · no dependencies · ')}
              <a href={REPO} target="_blank" rel="noopener noreferrer" data-analytics="iar_source_link">
                {t('código en GitHub', 'code on GitHub')}
              </a>
            </span>
          </p>
        </aside>
      </header>

      <section className="signal-iar-wide" aria-label={t('El encabezado de ia-router', 'The ia-router header')}>
        <Shot
          file="ia-router-header.png"
          alt={t(
            'Terminal con el encabezado de ia-router: logo, fecha de las métricas de Arena y Artificial Analysis, los tres modelos disponibles y el cuadro de entrada (la interfaz del programa está en inglés)',
            'Terminal with the ia-router header: logo, date of the Arena and Artificial Analysis metrics, the three available models and the input box',
          )}
          w={2000}
          h={926}
          priority
          caption={t(
            'El encabezado muestra de dónde vienen las métricas que rigen el ruteo, qué modelos tenés disponibles y el cuadro donde escribís o arrastrás archivos. La interfaz del programa está en inglés.',
            'The header shows where the metrics that drive the routing come from, which models you have available and the box where you type or drag files.',
          )}
        />
      </section>

      <section className="signal-iar-section" aria-labelledby="iar-problema">
        <div className="signal-iar-section__head">
          <span className="signal-eyebrow">{t('El problema', 'The problem')}</span>
          <h2 id="iar-problema">{t('Pagás tres suscripciones. ¿A cuál le mandás cada tarea?', 'You pay for three subscriptions. Which one do you send each task to?')}</h2>
        </div>
        <div className="signal-iar-pain">
          <div>
            <strong>{t('Elegís a ojo', 'You choose by eye')}</strong>
            <p>{t('Cada semana sale un modelo que es «el mejor». Sin un criterio común, decidís por costumbre.', 'Every week a new model is “the best”. Without a common criterion, you decide out of habit.')}</p>
          </div>
          <div>
            <strong>{t('Una cuota se agota y las otras sobran', 'One quota runs out and the others go unused')}</strong>
            <p>{t('Usás siempre el mismo modelo hasta el rate limit, mientras los otros dos quedan sin tocar.', 'You always use the same model until the rate limit, while the other two are left untouched.')}</p>
          </div>
          <div>
            <strong>{t('Los rankings se mueven, tu configuración no', 'Rankings move, your setup does not')}</strong>
            <p>{t('Lo que era cierto hace un mes puede no serlo hoy, y nadie te avisa qué cambió.', 'What was true a month ago may not be true today, and nobody tells you what changed.')}</p>
          </div>
        </div>
      </section>

      <section className="signal-iar-section" id="como-funciona" aria-labelledby="iar-como">
        <div className="signal-iar-section__head">
          <span className="signal-eyebrow">{t('Cómo funciona', 'How it works')}</span>
          <h2 id="iar-como">{t('Un puntaje por modelo y por tipo de tarea, con datos publicados.', 'One score per model and per kind of task, with published data.')}</h2>
        </div>
        <ol className="signal-iar-steps">
          <li>
            <strong>01</strong>
            <h3>{t('Clasifica la tarea', 'It classifies the task')}</h3>
            <p>{t('Código, debugging, escritura, análisis, matemática, contexto largo, imágenes… por reglas, sin gastar cuota.', 'Code, debugging, writing, analysis, math, long context, images… by rules, spending no quota.')}</p>
          </li>
          <li>
            <strong>02</strong>
            <h3>{t('Puntúa cada modelo', 'It scores each model')}</h3>
            <p>
              {t(
                <>
                  <b>Precisión</b> (Elo de Arena por categoría, con margen de error), <b>velocidad</b> (tokens por segundo) y <b>costo</b> (precio por millón de tokens), relativos a tus modelos.
                </>,
                <>
                  <b>Accuracy</b> (Arena Elo per category, with a margin of error), <b>speed</b> (tokens per second) and <b>cost</b> (price per million tokens), relative to your models.
                </>,
              )}
            </p>
          </li>
          <li>
            <strong>03</strong>
            <h3>{t('Ejecuta en tu CLI oficial', 'It runs in your official CLI')}</h3>
            <p>{t('Si hay rate limit o falta de login, prueba el siguiente. Cada respuesta muestra el modelo exacto y los tokens que gastó.', 'If there is a rate limit or a missing login, it tries the next one. Each answer shows the exact model and the tokens it used.')}</p>
          </li>
        </ol>
        <div className="signal-iar-pair">
          <Shot
            file="ia-router-ruteo.png"
            alt={t(
              'Terminal con una tarea y la tabla de ruteo: puntaje por modelo, categorías detectadas y modelo elegido (la interfaz del programa está en inglés)',
              'Terminal with a task and the routing table: score per model, detected categories and chosen model',
            )}
            w={2000}
            h={636}
            caption={t('Una tarea real: cómo la clasifica y qué puntaje obtiene cada modelo.', 'A real task: how it classifies it and what score each model gets.')}
          />
          <Shot
            file="ia-router-scores.png"
            alt={t(
              'Terminal con el comando /scores: tabla de puntajes por categoría y modelo con precisión, velocidad y costo (la interfaz del programa está en inglés)',
              'Terminal with the /scores command: table of scores per category and model with accuracy, speed and cost',
            )}
            w={2000}
            h={1092}
            caption={t('/scores: qué elige el router en cada categoría. Con una categoría muestra el desglose y las fuentes.', '/scores: what the router picks in each category. With a category it shows the breakdown and the sources.')}
          />
        </div>
        <p className="signal-iar-note">
          <Sparkles size={15} aria-hidden="true" />{' '}
          {t('Todo es explicable: cada número tiene su fuente a la vista, y al actualizar las métricas ves qué cambió en el ruteo.', 'Everything is explainable: every number has its source in plain sight, and when you update the metrics you see what changed in the routing.')}
        </p>
      </section>

      <section className="signal-iar-section" id="casos" aria-labelledby="iar-casos">
        <div className="signal-iar-section__head">
          <span className="signal-eyebrow">{t('Casos de uso', 'Use cases')}</span>
          <h2 id="iar-casos">{t('Para quien usa varias IA todos los días.', 'For anyone who uses several AIs every day.')}</h2>
        </div>
        <div className="signal-iar-grid">
          {USE_CASES.map((c) => (
            <article className="signal-card signal-iar-case" key={c.title.es}>
              <span className="signal-iar-case__icon">{c.icon}</span>
              <h3>{c.title[lang]}</h3>
              <p>{c.text[lang]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="signal-iar-section signal-iar-stack" id="prioridades" aria-labelledby="iar-prior">
        <div>
          <span className="signal-eyebrow">{t('Vos ponés el criterio', 'You set the criterion')}</span>
          <h2 id="iar-prior">{t('¿En código priorizás precisión, velocidad o costo?', 'For code, do you prioritize accuracy, speed or cost?')}</h2>
          <p>
            {t(
              'Cinco preguntas de opción múltiple, una por tipo de tarea. Con tus respuestas el ruteo se rearma al instante, sin configurar nada a mano. Si no querés responder, rigen valores por defecto razonables.',
              'Five multiple-choice questions, one per kind of task. With your answers the routing is rebuilt instantly, with nothing to configure by hand. If you prefer not to answer, sensible defaults apply.',
            )}
          </p>
          <ul className="signal-iar-list">
            <li>
              <Gauge size={16} aria-hidden="true" />{' '}
              {t('Velocidad y costo se ofrecen solo cuando hay datos para todos tus modelos: nunca se mezclan escalas.', 'Speed and cost are offered only when there is data for all your models: scales are never mixed.')}
            </li>
            <li>
              <Scale size={16} aria-hidden="true" /> {t('Las diferencias dentro del margen de error no premian a nadie.', 'Differences within the margin of error reward nobody.')}
            </li>
          </ul>
        </div>
        <Shot
          file="ia-router-prioridades.png"
          alt={t(
            'Terminal con la pregunta «For code and debugging, what do you prioritize?» y cuatro opciones: precisión, equilibrado, velocidad y costo (la interfaz del programa está en inglés)',
            'Terminal with the question “For code and debugging, what do you prioritize?” and four options: accuracy, balanced, speed and cost',
          )}
          w={2000}
          h={678}
          caption={t('El selector de prioridades: flechas y Enter.', 'The priorities selector: arrows and Enter.')}
        />
      </section>

      <section className="signal-iar-section signal-iar-split" id="conectores" aria-labelledby="iar-connectors">
        <div>
          <span className="signal-eyebrow">{t('Nuevo en 0.4 · Conectores', 'New in 0.4 · Connectors')}</span>
          <h2 id="iar-connectors">{t('Que cualquier modelo use tus otras apps.', 'Let any model use your other apps.')}</h2>
          <p>
            {t(
              'Registrás servidores MCP una sola vez (Gmail, Calendar, Drive, Slack, GitHub, tu CRM…) y el router se los da a claude, codex y agy a través de un único proxy, y cada tarea recibe solo los conectores que necesita. Un solo lugar para permisos, auditoría y credenciales, con el modelo que sea.',
              'You register MCP servers once (Gmail, Calendar, Drive, Slack, GitHub, your CRM…) and the router hands them to claude, codex and agy through a single proxy, and each task gets only the connectors it needs. One place for permissions, audit and credentials, with whichever model.',
            )}
          </p>
          <ul className="signal-iar-list">
            <li>
              <ShieldCheck size={16} aria-hidden="true" />{' '}
              {t('El router nunca toca tokens OAuth: cada servidor MCP hace su propio login. Las claves pueden ser referencias ${NOMBRE} a tu entorno.', 'The router never touches OAuth tokens: each MCP server does its own login. Keys can be ${NAME} references to your environment.')}
            </li>
            <li>
              <Scale size={16} aria-hidden="true" />{' '}
              {t('Pueden leer y escribir: ocultá herramientas con listas allow/deny o apagalos con /connectors off.', 'They can read and write: hide tools with allow/deny lists or turn them off with /connectors off.')}
            </li>
            <li>
              <Gauge size={16} aria-hidden="true" />{' '}
              {t('Cada llamada queda en un log local, sin argumentos ni resultados.', 'Every call is recorded in a local log, without arguments or results.')}
            </li>
          </ul>
        </div>
        <ol className="signal-iar-install">
          <li>
            <strong>{t('1 · Registrá un servidor', '1 · Register a server')}</strong>
            <CopyCommand lang={lang} command="ia-router connectors add files -- npx -y @modelcontextprotocol/server-filesystem ~/Documents" />
            <p>{t('Usá el servidor MCP de la app que quieras; su documentación explica cómo iniciar sesión.', 'Use the MCP server of the app you want; its documentation explains how to log in.')}</p>
          </li>
          <li>
            <strong>{t('2 · Probalo sin gastar cuota', '2 · Test it without spending quota')}</strong>
            <CopyCommand lang={lang} command="ia-router connectors test" />
          </li>
          <li>
            <strong>{t('3 · Usalo desde el chat', '3 · Use it from the chat')}</strong>
            <CopyCommand lang={lang} command="ia-router" />
            <p>
              {t(
                <>
                  Con conectores registrados, cada tarea los usa; <code>/connectors off</code> los apaga. Para <code>agy</code>, una vez: <code>ia-router connectors install agy</code>.
                </>,
                <>
                  With connectors registered, every task uses them; <code>/connectors off</code> turns them off. For <code>agy</code>, once: <code>ia-router connectors install agy</code>.
                </>,
              )}
            </p>
          </li>
        </ol>
      </section>

      <section className="signal-iar-wide" aria-label={t('Conectores en la terminal', 'Connectors in the terminal')}>
        <Shot
          file="ia-router-connectors.png"
          alt={t(
            'Terminal registrando dos servidores MCP oficiales (filesystem y memory), probándolos con connectors test y listándolos (la interfaz del programa está en inglés)',
            'Terminal registering two official MCP servers (filesystem and memory), testing them with connectors test and listing them',
          )}
          w={2000}
          h={1008}
          caption={t(
            'Salida real: se registran dos servidores MCP oficiales, se prueban sin gastar cuota y se listan. Cualquier modelo los usa a través del mismo proxy.',
            'Real output: two official MCP servers are registered, tested without spending quota and listed. Any model uses them through the same proxy.',
          )}
        />
      </section>

      <section className="signal-iar-section" aria-labelledby="iar-trust">
        <div className="signal-iar-section__head">
          <span className="signal-eyebrow">{t('Sin sorpresas', 'No surprises')}</span>
          <h2 id="iar-trust">{t('Pensado para no sacarte el control.', 'Designed not to take control away from you.')}</h2>
        </div>
        <div className="signal-iar-trust">
          {TRUST.map(([title, text]) => (
            <div key={title.es}>
              <strong>{title[lang]}</strong>
              <p>{text[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="signal-iar-section signal-iar-split" id="instalar" aria-labelledby="iar-install">
        <div>
          <span className="signal-eyebrow">{t('Instalar', 'Install')}</span>
          <h2 id="iar-install">{t('Mac, Linux y Windows. Elegí tu sistema.', 'Mac, Linux and Windows. Pick your system.')}</h2>
          <p>
            {t(
              'Disponible para macOS, Linux y Windows (con WSL 2). Requiere Python 3.9 o superior y no tiene otras dependencias. Necesitás además al menos uno de los CLIs oficiales instalado y logueado (claude, codex o agy): el router no los instala por vos.',
              'Available for macOS, Linux and Windows (with WSL 2). It requires Python 3.9 or higher and has no other dependencies. You also need at least one of the official CLIs installed and logged in (claude, codex or agy): the router does not install them for you.',
            )}
          </p>
          <ul className="signal-iar-list">
            <li>
              <Gauge size={16} aria-hidden="true" />{' '}
              <span>
                {t(<><b>macOS:</b> Homebrew o pipx.</>, <><b>macOS:</b> Homebrew or pipx.</>)}
              </span>
            </li>
            <li>
              <Gauge size={16} aria-hidden="true" />{' '}
              <span>
                {t(<><b>Linux:</b> pipx, con el gestor de paquetes de tu distribución.</>, <><b>Linux:</b> pipx, with your distribution&apos;s package manager.</>)}
              </span>
            </li>
            <li>
              <Gauge size={16} aria-hidden="true" />{' '}
              <span>
                {t(<><b>Windows:</b> instalás WSL 2 una vez y seguís los pasos de Linux dentro de Ubuntu.</>, <><b>Windows:</b> install WSL 2 once and follow the Linux steps inside Ubuntu.</>)}
              </span>
            </li>
          </ul>
        </div>
        <ol className="signal-iar-install">
          <li>
            <strong>{t('1 · Instalá', '1 · Install')}</strong>
            <p className="signal-iar-opt">
              <b>macOS</b>
            </p>
            <CopyCommand lang={lang} command="brew install BraianTroncoso/tap/ia-router" label="Homebrew" />
            <p>
              {t('O con pipx: ', 'Or with pipx: ')}
              <code>brew install pipx &amp;&amp; pipx ensurepath</code> {t('y luego', 'and then')} <code>pipx install ia-router</code>.
            </p>
            <p className="signal-iar-opt">
              <b>Linux</b>
            </p>
            <CopyCommand lang={lang} command="sudo apt update && sudo apt install -y pipx curl && pipx ensurepath" label="Debian / Ubuntu" />
            <CopyCommand lang={lang} command="sudo dnf install -y pipx curl && pipx ensurepath" label="Fedora" />
            <CopyCommand lang={lang} command="pipx install ia-router" label="pipx" />
            <p>
              {t('En otra distribución: ', 'On another distribution: ')}
              <code>python3 -m pip install --user pipx &amp;&amp; python3 -m pipx ensurepath</code>. {t('Abrí una terminal nueva después de ensurepath.', 'Open a new terminal after ensurepath.')}
            </p>
            <p className="signal-iar-opt">
              <b>{t('Windows (WSL 2)', 'Windows (WSL 2)')}</b>
            </p>
            <CopyCommand lang={lang} command="wsl --install -d Ubuntu" label="PowerShell (admin)" />
            <p>
              {t(
                <>
                  Reiniciá, abrí <b>Ubuntu</b> desde el menú Inicio, creá tu usuario y seguí los pasos de Linux de arriba dentro de esa ventana. Instalá y logueá <code>claude</code>, <code>codex</code> o <code>agy</code> también dentro de WSL. Para la interfaz web usá <code>ia-router ui --no-open</code> y abrí la dirección que imprime en tu navegador de Windows.
                </>,
                <>
                  Restart, open <b>Ubuntu</b> from the Start menu, create your user and follow the Linux steps above inside that window. Install and log in to <code>claude</code>, <code>codex</code> or <code>agy</code> inside WSL as well. For the web interface use <code>ia-router ui --no-open</code> and open the address it prints in your Windows browser.
                </>,
              )}
            </p>
          </li>
          <li>
            <strong>{t('2 · Verificá', '2 · Verify')}</strong>
            <CopyCommand lang={lang} command="ia-router --version" />
            <CopyCommand lang={lang} command="ia-router doctor" />
            <p>
              {t(
                <>
                  <code>doctor</code> muestra qué CLIs tenés instalados y qué modelo usa cada uno, sin gastar cuota. Si dice <code>command not found</code>, ejecutá <code>pipx ensurepath</code> y abrí una terminal nueva.
                </>,
                <>
                  <code>doctor</code> shows which CLIs you have installed and which model each one uses, spending no quota. If it says <code>command not found</code>, run <code>pipx ensurepath</code> and open a new terminal.
                </>,
              )}
            </p>
          </li>
          <li>
            <strong>{t('3 · Abrilo', '3 · Open it')}</strong>
            <CopyCommand lang={lang} command="ia-router" />
            <p>
              {t(
                'La primera vez revisa qué CLIs tenés instalados y te da el paso exacto para los que falten; después, antes de gastar algo, detecta qué modelo usa cada uno y, si las métricas son viejas, ofrece actualizarlas.',
                'The first time it checks which CLIs you have installed and gives you the exact step for any that are missing; then, before spending anything, it detects which model each one uses and, if the metrics are old, offers to update them.',
              )}
            </p>
          </li>
          <li>
            <strong>{t('4 · (Opcional) Sumá velocidad y costo', '4 · (Optional) Add speed and cost')}</strong>
            <p>
              {t('Creá una clave gratuita en ', 'Create a free key at ')}
              <a href="https://artificialanalysis.ai/" target="_blank" rel="noopener noreferrer">
                artificialanalysis.ai
              </a>{' '}
              {t('y guardala en un archivo ', 'and save it in a ')}
              <code>.env</code>
              {t(':', ' file:')}
            </p>
            <CopyCommand lang={lang} command={t("mkdir -p ~/.ia-router && echo 'ARTIFICIAL_ANALYSIS_API_KEY=tu_clave' > ~/.ia-router/.env", "mkdir -p ~/.ia-router && echo 'ARTIFICIAL_ANALYSIS_API_KEY=your_key' > ~/.ia-router/.env")} />
            <CopyCommand lang={lang} command="ia-router metrics refresh" />
          </li>
          <li>
            <strong>{t('Actualizar y desinstalar', 'Update and uninstall')}</strong>
            <p>
              Homebrew: <code>brew upgrade ia-router</code> · <code>brew uninstall ia-router</code>
              <br />
              pipx: <code>pipx upgrade ia-router</code> · <code>pipx uninstall ia-router</code>
              <br />
              pip: <code>python3 -m pip install -U ia-router</code> · <code>python3 -m pip uninstall ia-router</code>
            </p>
            <p>
              {t('Desinstalar no borra tus datos (', 'Uninstalling does not delete your data (')}
              <code>~/.ia-router</code>
              {t(').', ').')}
            </p>
          </li>
        </ol>

        <div className="signal-iar-links" aria-label={t('Dónde encontrar ia-router', 'Where to find ia-router')}>
          <strong>{t('Dónde encontrarlo', 'Where to find it')}</strong>
          <ul>
            <li>
              <a href="https://pypi.org/project/ia-router/" target="_blank" rel="noopener noreferrer" data-analytics="iar_link_pypi">PyPI</a>
              <span>pipx install ia-router</span>
            </li>
            <li>
              <a href="https://github.com/BraianTroncoso/homebrew-tap" target="_blank" rel="noopener noreferrer" data-analytics="iar_link_homebrew">{t('Tap de Homebrew', 'Homebrew tap')}</a>
              <span>brew install BraianTroncoso/tap/ia-router</span>
            </li>
            <li>
              <a href={REPO} target="_blank" rel="noopener noreferrer" data-analytics="iar_link_source">{t('Código en GitHub', 'Code on GitHub')}</a>
              <span>Apache-2.0</span>
            </li>
            <li>
              <a href={`${REPO}/blob/main/docs/USAGE.md`} target="_blank" rel="noopener noreferrer" data-analytics="iar_link_docs">{t('Guía de uso', 'Usage guide')}</a>
              <span>{t('paso a paso, con salidas reales (en inglés)', 'step by step, with real outputs')}</span>
            </li>
            <li>
              <a href={`${REPO}/blob/main/CHANGELOG.md`} target="_blank" rel="noopener noreferrer" data-analytics="iar_link_changelog">{t('Cambios', 'Changelog')}</a>
              <span>{t('qué trae cada versión', 'what each version brings')}</span>
            </li>
            <li>
              <a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer" data-analytics="iar_link_issues">{t('Problemas e ideas', 'Problems and ideas')}</a>
              <span>{t('issues en GitHub', 'issues on GitHub')}</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="signal-iar-wide" aria-label={t('La primera apertura', 'The first open')}>
        <Shot
          file="ia-router-onboarding.png"
          alt={t(
            'Terminal con la primera apertura en una máquina que solo tiene claude: la tabla de CLIs y el paso exacto para instalar codex y antigravity (la interfaz del programa está en inglés)',
            'Terminal showing the first open on a machine that only has claude: the table of CLIs and the exact step to install codex and antigravity',
          )}
          w={2000}
          h={1050}
          caption={t(
            'Salida real de la primera apertura con solo claude instalado: te dice qué falta y cómo resolverlo, sin instalar nada por vos. Repetilo con /setup.',
            'Real output of the first open with only claude installed: it tells you what is missing and how to fix it, without installing anything for you. Repeat it with /setup.',
          )}
        />
      </section>

      <section className="signal-iar-section" aria-labelledby="iar-more">
        <div className="signal-iar-section__head">
          <span className="signal-eyebrow">{t('Nuevo en 0.6', 'New in 0.6')}</span>
          <h2 id="iar-more">{t('Para scripts, para comparar y para cuidar tu cuota.', 'For scripts, for comparing and for watching your quota.')}</h2>
        </div>
        <div className="signal-iar-pair">
          <Shot
            file="ia-router-compare.png"
            alt={t(
              'Terminal con ask --compare: la misma tarea corrida en claude y en codex, cada respuesta con su modelo, tokens, tiempo y costo estimado (la interfaz del programa está en inglés)',
              'Terminal with ask --compare: the same task run on claude and on codex, each answer with its model, tokens, time and estimated cost',
            )}
            w={2000}
            h={636}
            caption={t('ask --compare: una tarea, dos modelos, con tiempo y costo. Siempre explícito: gasta cuota en cada uno.', 'ask --compare: one task, two models, with time and cost. Always explicit: it spends quota on each.')}
          />
          <Shot
            file="ia-router-usage.png"
            alt={t(
              'Terminal con ia-router usage: tokens de las últimas 5 horas, 24 horas y 7 días por modelo, y el costo estimado (la interfaz del programa está en inglés)',
              'Terminal with ia-router usage: tokens over the last 5 hours, 24 hours and 7 days per model, and the estimated cost',
            )}
            w={2000}
            h={760}
            caption={t('ia-router usage: tokens y costo estimado por modelo. El límite se aprende de tu historial; sin un rate limit registrado no hay referencia.', 'ia-router usage: tokens and estimated cost per model. The limit is learned from your history; without a recorded rate limit there is no reference.')}
          />
        </div>
        <Shot
          file="ia-router-scripts.png"
          alt={t(
            'Terminal con una entrada por pipe y la salida JSON de ask --json filtrada con jq (la interfaz del programa está en inglés)',
            'Terminal with a piped input and the JSON output of ask --json filtered with jq',
          )}
          w={2000}
          h={470}
          caption={t('Modo script: entrada por pipe y salida --json (modelo, tokens, costo estimado, ruteo), lista para shell, cron o CI.', 'Script mode: piped input and --json output (model, tokens, estimated cost, routing), ready for shell, cron or CI.')}
        />
      </section>

      <section className="signal-iar-section" aria-labelledby="iar-ui">
        <div className="signal-iar-section__head">
          <span className="signal-eyebrow">{t('Nuevo · en el navegador', 'New · in the browser')}</span>
          <h2 id="iar-ui">{t('La misma herramienta, también sin terminal.', 'The same tool, without the terminal too.')}</h2>
          <p>
            {t(
              'ia-router ui abre una pestaña local con la misma identidad que el CLI. Una regla: lo que se puede hacer en uno se puede hacer en el otro. Escucha solo en 127.0.0.1 y cada pedido necesita un token aleatorio.',
              'ia-router ui opens a local tab with the same identity as the CLI. One rule: whatever you can do in one you can do in the other. It listens on 127.0.0.1 only and every request needs a random token.',
            )}
          </p>
        </div>
        <Shot
          zoom
          file="ia-router-ui-chat.png"
          alt={t(
            'Interfaz web de ia-router con una respuesta real de antigravity: modelo, tokens, tiempo, costo estimado y el detalle de por qué se eligió ese modelo',
            'ia-router web interface with a real answer from antigravity: model, tokens, time, estimated cost and why that model was picked',
          )}
          w={2000}
          h={1281}
          caption={t('Una respuesta real en el navegador, con el modelo, los tokens, el costo estimado y "Why this model".', 'A real answer in the browser, with the model, tokens, estimated cost and "Why this model".')}
        />
        <div className="signal-iar-pair signal-iar-pair--grid">
          <Shot
          zoom
            file="ia-router-ui-compare.png"
            alt={t('Interfaz web con Compare: la misma pregunta respondida por antigravity y codex, lado a lado', 'Web interface with Compare: the same question answered by antigravity and codex, side by side')}
            w={2000}
            h={1281}
            caption={t('Compare: una tarea, dos modelos, lado a lado. Gasta cuota en cada uno.', 'Compare: one task, two models, side by side. It spends quota on each.')}
          />
          <Shot
          zoom
            file="ia-router-ui-routing.png"
            alt={t('Interfaz web con la vista previa del ruteo: el ranking de modelos para la tarea escrita, sin gastar cuota', 'Web interface with the routing preview: the ranking of models for the task you wrote, spending no quota')}
            w={2000}
            h={1281}
            caption={t('Preview routing: qué modelo elegiría el router y por qué, antes de gastar nada.', 'Preview routing: which model the router would pick and why, before spending anything.')}
          />
          <Shot
          zoom
            file="ia-router-ui-connectors.png"
            alt={t('Administrador de conectores: el servidor memory real agregado desde una plantilla y probado, con sus nueve herramientas', 'Connector manager: the real memory server added from a template and tested, with its nine tools')}
            w={2000}
            h={1281}
            caption={t('Conectores desde la página: plantilla, comando libre o URL; probar sin gastar cuota.', 'Connectors from the page: a template, a free command or a URL; test without spending quota.')}
          />
          <Shot
          zoom
            file="ia-router-ui-confirm.png"
            alt={t('Administrador de conectores pidiendo confirmar el comando exacto antes de guardarlo', 'Connector manager asking you to confirm the exact command before saving it')}
            w={2000}
            h={1281}
            caption={t('Un comando libre se muestra y se confirma antes de guardarlo. Nunca pasa por una shell y los secretos no vuelven a la página.', 'A free command is shown and confirmed before it is saved. It never goes through a shell and secrets never come back to the page.')}
          />
          <Shot
          zoom
            file="ia-router-ui-settings.png"
            alt={t('Ajustes: estado de los CLIs, uso en tokens e historial por modelo', 'Settings: the state of the CLIs, token usage and history per model')}
            w={2000}
            h={1281}
            caption={t('Ajustes: estado de los CLIs, comprobar sesiones, uso e historial por modelo.', 'Settings: the state of the CLIs, login check, usage and history per model.')}
          />
          <Shot
          zoom
            file="ia-router-ui-scores.png"
            alt={t('Ajustes con los puntajes por modelo para la categoría coding y de dónde sale cada número', 'Settings with the score per model for the coding category and where each number comes from')}
            w={2000}
            h={1281}
            caption={t('Puntajes por categoría, con el detalle de cada número (Arena, y velocidad y costo si tenés la clave).', 'Scores per category, with the source of every number (Arena, and speed and cost if you have the key).')}
          />
        </div>
      </section>

      <section className="signal-iar-section" aria-labelledby="iar-limits">
        <div className="signal-iar-section__head">
          <span className="signal-eyebrow">{t('Con honestidad', 'In all honesty')}</span>
          <h2 id="iar-limits">{t('Lo que conviene saber.', 'What is worth knowing.')}</h2>
        </div>
        <ul className="signal-iar-limits">
          <li>
            {t(
              <>
                <b>Arena mide preferencia humana</b>, no si la respuesta es correcta. Por eso se complementa con benchmarks con respuesta correcta cuando hay clave.
              </>,
              <>
                <b>Arena measures human preference</b>, not whether the answer is correct. That is why it is complemented with correct-answer benchmarks when there is a key.
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <b>Con modelos de frontera, la precisión suele empatar</b> dentro del margen de error. Ahí desempatan la velocidad y el costo.
              </>,
              <>
                <b>With frontier models, accuracy usually ties</b> within the margin of error. Speed and cost break the tie.
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <b>El costo es el precio de lista por token</b>: un proxy del consumo de cuota, no tu cuota real de suscripción.
              </>,
              <>
                <b>Cost is the list price per token</b>: a proxy for quota consumption, not your real subscription quota.
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <b>Mide modelos, no tu CLI.</b> Cada CLI puede correr con otro nivel de esfuerzo que el del ranking; se marca como aproximado.
              </>,
              <>
                <b>It measures models, not your CLI.</b> Each CLI may run at a different effort level than the ranking’s; it is marked as approximate.
              </>,
            )}
          </li>
        </ul>
      </section>

      <section className="signal-service-faq" id="faq" aria-labelledby="iar-faq">
        <div>
          <span className="signal-eyebrow">{t('Preguntas', 'Questions')}</span>
          <h2 id="iar-faq">{t('Lo que suelen preguntar.', 'What people usually ask.')}</h2>
        </div>
        <div>
          {FAQ.map((item, index) => (
            <details key={item.question.es} data-analytics={`iar_faq_${index + 1}`} data-analytics-surface="iar_faq">
              <summary>{item.question[lang]}</summary>
              <p>{item.answer[lang]}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="signal-section signal-final-cta">
        <div className="signal-final-cta__panel">
          <span className="signal-eyebrow">{t('Probalo', 'Try it')}</span>
          <h2>{t('Dejá de elegir a ojo.', 'Stop choosing by eye.')}</h2>
          <p>
            {t(
              'Instalalo, abrilo y mirá qué elige para cada tipo de tarea y por qué. Si querés este criterio para tu equipo, hablemos.',
              'Install it, open it and see what it picks for each kind of task and why. If you want this criterion for your team, let’s talk.',
            )}
          </p>
          <div className="signal-iar-actions">
            <a className="signal-offer-button" href="#instalar" data-analytics="iar_final_install">
              {t('Instalar ia-router', 'Install ia-router')} <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link className="signal-button signal-button--secondary" href={servicesHref} data-analytics="iar_final_services">
              {t('Ver servicios', 'See services')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
