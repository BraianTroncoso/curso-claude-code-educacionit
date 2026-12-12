'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'es' | 'en' | 'pt';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  nav_portfolio: { es: 'Portfolio', en: 'Portfolio', pt: 'Portfólio' },
  nav_consulting: { es: 'Consultoría', en: 'Consulting', pt: 'Consultoria' },
  nav_blog: { es: 'Blog', en: 'Blog', pt: 'Blog' },
  nav_recursos: { es: 'Recursos', en: 'Resources', pt: 'Recursos' },
  nav_contact: { es: 'Contacto', en: 'Contact', pt: 'Contato' },
  hero_available: { es: 'Disponible para proyectos', en: 'Available for projects', pt: 'Disponível para projetos' },
  hero_cta_consulting: { es: 'Ver Consultoría', en: 'See Consulting', pt: 'Ver Consultoria' },
  hero_cta_download: { es: 'Descargar CV', en: 'Download CV', pt: 'Baixar CV' },
  about_title: { es: 'Sobre mí', en: 'About Me', pt: 'Sobre mim' },
  experience_title: { es: 'Experiencia Profesional', en: 'Professional Experience', pt: 'Experiência Profissional' },
  projects_title: { es: 'Proyectos Destacados', en: 'Featured Projects', pt: 'Projetos em Destaque' },
  education_title: { es: 'Educación', en: 'Education', pt: 'Educação' },
  certifications_title: { es: 'Certificaciones', en: 'Certifications', pt: 'Certificações' },
  skills_title: { es: 'Stack Tecnológico', en: 'Tech Stack', pt: 'Stack Tecnológico' },
  contact_title: { es: 'Contacto', en: 'Contact', pt: 'Contato' },
  view_repo: { es: 'Ver Repositorio', en: 'View Repository', pt: 'Ver Repositório' },
  see_more: { es: 'Ver más', en: 'See more', pt: 'Ver mais' },
  filter_all: { es: 'Todos', en: 'All', pt: 'Todos' },
  load_more: { es: 'Ver más proyectos', en: 'Load more projects', pt: 'Ver mais projetos' },
  footer_design: { es: 'Diseñado con', en: 'Designed with', pt: 'Desenvolvido com' },
  footer_location: { es: 'en Buenos Aires', en: 'in Buenos Aires', pt: 'em Buenos Aires' },
  footer_portfolio_desc: { es: 'Instructor de Claude & Claude Code en EducacionIT.\nBuenos Aires, Argentina.', en: 'Claude & Claude Code Automation Instructor at EducacionIT.\nBuenos Aires, Argentina.', pt: 'Instrutor de Claude & Claude Code na EducacionIT.\nBuenos Aires, Argentina.' },
  footer_consulting_desc: { es: 'Consultoría tech especializada en automatización, BI e IA para PyMEs.\nTransformamos procesos en ventajas competitivas con ROI medible.', en: 'Tech consulting specialized in automation, BI and AI for SMEs.\nWe turn processes into competitive advantages with measurable ROI.', pt: 'Consultoria tech especializada em automação, BI e IA para PMEs.\nTransformamos processos em vantagens competitivas com ROI mensurável.' },
  consulting_hero_title: { es: 'Tecnología que impulsa tu negocio', en: 'Technology that drives your business', pt: 'Tecnologia que impulsiona seu negócio' },
  consulting_hero_sub: { es: 'Automatización IA y Business Intelligence para PyMEs', en: 'AI Automation and Business Intelligence for SMEs', pt: 'Automação com IA e Business Intelligence para PMEs' },
  consulting_cta: { es: 'Diagnóstico Gratuito', en: 'Free Diagnosis', pt: 'Diagnóstico Gratuito' },
  consulting_services_title: { es: 'Nuestros Packs', en: 'Our Packs', pt: 'Nossos Pacotes' },
  consulting_examples_title: { es: 'Casos de Éxito', en: 'Case Studies', pt: 'Casos de Sucesso' },
  consulting_process_title: { es: 'Nuestro Proceso', en: 'Our Process', pt: 'Nosso Processo' },
  consulting_contact_title: { es: 'Agendá tu diagnóstico', en: 'Schedule your diagnosis', pt: 'Agende seu diagnóstico' },
  blog_title: { es: 'Blog Técnico', en: 'Technical Blog', pt: 'Blog Técnico' },
  blog_subtitle: { es: 'Data Engineering en las Trincheras', en: 'Data Engineering in the Trenches', pt: 'Data Engineering nas Trincheiras' },
  blog_read_more: { es: 'Leer más', en: 'Read more', pt: 'Ler mais' },
  blog_filter_all: { es: 'Todos', en: 'All', pt: 'Todos' },
  recursos_title: { es: 'Recursos Útiles', en: 'Useful Resources', pt: 'Recursos Úteis' },
  recursos_subtitle: { es: 'Herramientas financieras y calculadoras para Argentina', en: 'Financial tools and calculators for Argentina', pt: 'Ferramentas financeiras e calculadoras para a Argentina' },
  recursos_tab_calculator: { es: 'Calculadora Ganancias', en: 'Income Tax Calculator', pt: 'Calculadora de Imposto de Renda' },
  recursos_tab_salary: { es: 'Simulador Sueldo', en: 'Salary Simulator', pt: 'Simulador de Salário' },
  recursos_tab_dashboard: { es: 'Dashboard Inversiones', en: 'Investment Dashboard', pt: 'Painel de Investimentos' },
  recursos_tab_rates: { es: 'Cotizaciones', en: 'Exchange Rates', pt: 'Cotações' },
  recursos_calc_btn: { es: 'Calcular', en: 'Calculate', pt: 'Calcular' },
  recursos_result_tax: { es: 'Impuesto estimado', en: 'Estimated tax', pt: 'Imposto estimado' },
  recursos_salary_gross: { es: 'Sueldo Bruto', en: 'Gross Salary', pt: 'Salário Bruto' },
  recursos_salary_net: { es: 'Sueldo Neto', en: 'Net Salary', pt: 'Salário Líquido' },
  recursos_salary_deductions: { es: 'Deducciones', en: 'Deductions', pt: 'Deduções' },
  recursos_rates_official: { es: 'Dólar Oficial', en: 'Official Dollar', pt: 'Dólar Oficial' },
  recursos_rates_blue: { es: 'Dólar Blue', en: 'Blue Dollar', pt: 'Dólar Blue' },
  recursos_rates_mep: { es: 'Dólar MEP', en: 'MEP Dollar', pt: 'Dólar MEP' },
  recursos_rates_ccl: { es: 'Dólar CCL', en: 'CCL Dollar', pt: 'Dólar CCL' },
  recursos_loading: { es: 'Cargando...', en: 'Loading...', pt: 'Carregando...' },
  recursos_error: { es: 'Error al cargar datos', en: 'Error loading data', pt: 'Erro ao carregar dados' },
  newsletter_title: { es: 'The Data Digest', en: 'The Data Digest', pt: 'The Data Digest' },
  newsletter_sub: { es: 'Data + Finanzas Argentina, cada semana', en: 'Data + Argentina Finance, every week', pt: 'Dados + Finanças Argentina, toda semana' },
  newsletter_btn: { es: 'Suscribirse gratis', en: 'Subscribe free', pt: 'Inscrever-se grátis' },
  newsletter_placeholder: { es: 'tu@email.com', en: 'your@email.com', pt: 'seu@email.com' },
  terminal_welcome: { es: 'Bienvenido a mi CV interactivo. Escribe "help" para ver los comandos.', en: 'Welcome to my interactive CV. Type "help" to see commands.', pt: 'Bem-vindo ao meu CV interativo. Digite "help" para ver os comandos.' },
  terminal_help: { es: 'Comandos: about, experience, education, projects [--tag <tech>], contact, neofetch, matrix, clear, gui', en: 'Commands: about, experience, education, projects [--tag <tech>], contact, neofetch, matrix, clear, gui', pt: 'Comandos: about, experience, education, projects [--tag <tech>], contact, neofetch, matrix, clear, gui' },
  terminal_not_found: { es: 'bash: command not found: {cmd}', en: 'bash: command not found: {cmd}', pt: 'bash: command not found: {cmd}' },
  contact_send: { es: 'Enviar mensaje', en: 'Send message', pt: 'Enviar mensagem' },
  contact_name: { es: 'Nombre', en: 'Name', pt: 'Nome' },
  contact_email: { es: 'Email', en: 'Email', pt: 'Email' },
  contact_message: { es: 'Mensaje', en: 'Message', pt: 'Mensagem' },
  floating_cta_cv: { es: 'Contactame', en: 'Contact me', pt: 'Fale comigo' },
  floating_cta_consulting: { es: 'Contactanos', en: 'Contact us', pt: 'Fale conosco' },
  floating_cta_blog: { es: 'Contactanos', en: 'Contact us', pt: 'Fale conosco' },
  floating_cta_recursos: { es: 'Contactanos', en: 'Contact us', pt: 'Fale conosco' },

  // Services & commerce. Service copy itself lives bilingual in lib/offers.ts;
  // these keys only cover reusable UI labels.
  services_eyebrow: { es: 'EducacionIT / Servicios a demanda', en: 'EducacionIT / On-demand services', pt: 'EducacionIT / Serviços sob demanda' },
  services_grid_eyebrow: { es: 'Servicios a demanda', en: 'On-demand services', pt: 'Serviços sob demanda' },
  services_grid_title: { es: 'Comprá claridad antes de comprar complejidad.', en: 'Buy clarity before you buy complexity.', pt: 'Compre clareza antes de comprar complexidade.' },
  services_grid_sub: { es: 'Alcance y entrega definidos: precio directo o presupuesto a medida. Si avanzamos con una implementación, descontamos el diagnóstico correspondiente.', en: 'Scope and delivery defined upfront: direct pricing or custom quote. If we later move into an implementation, we credit the diagnostic fee.', pt: 'Escopo e entrega definidos: preço direto ou orçamento sob medida. Se avançarmos com uma implementação, descontamos o diagnóstico correspondente.' },
  services_best_first_step: { es: 'Mejor primer paso', en: 'Best first step', pt: 'Melhor primeiro passo' },
  services_single_payment: { es: 'pago único', en: 'one-time payment', pt: 'pagamento único' },
  services_custom_quote: { es: 'A medida', en: 'Custom', pt: 'Sob medida' },
  services_quote_note: { es: 'presupuesto según alcance', en: 'quote based on scope', pt: 'orçamento conforme o escopo' },
  services_see_detail: { es: 'Ver detalle', en: 'View details', pt: 'Ver detalhes' },
  services_see_service: { es: 'Ver servicio', en: 'View service', pt: 'Ver serviço' },
  services_back_home: { es: 'Volver al inicio', en: 'Back to home', pt: 'Voltar ao início' },
  services_back_services: { es: 'Volver a servicios', en: 'Back to services', pt: 'Voltar aos serviços' },
  services_article_cta: { es: 'Convertí la lectura en una decisión', en: 'Turn this reading into a decision', pt: 'Transforme a leitura em uma decisão' },
  services_detail_eyebrow: { es: 'Servicio a demanda', en: 'On-demand service', pt: 'Serviço sob demanda' },
  services_detail_outcome: { es: 'Resultado', en: 'Outcome', pt: 'Resultado' },
  services_detail_for_you: { es: 'Es para vos si…', en: 'This is for you if…', pt: 'É para você se…' },
  services_detail_you_get: { es: 'Qué recibís', en: 'What you get', pt: 'O que você recebe' },
  services_detail_guarantee: { es: 'Si avanzamos con una implementación, descontamos el diagnóstico aplicable.', en: 'If we move on to an implementation, the applicable diagnostic fee is credited.', pt: 'Se avançarmos com uma implementação, descontamos o diagnóstico aplicável.' },
  services_detail_final_eyebrow: { es: '¿Listo para empezar?', en: 'Ready to start?', pt: 'Pronto para começar?' },
  services_detail_final_title: { es: 'Reservá ahora y trabajamos directamente sobre tu caso.', en: 'Book now and we work directly on your case.', pt: 'Reserve agora e trabalhamos diretamente no seu caso.' },
  checkout_buy_now: { es: 'Comprar ahora', en: 'Buy now', pt: 'Comprar agora' },
  checkout_reserve: { es: 'Reservar servicio', en: 'Book service', pt: 'Reservar serviço' },
  checkout_request: { es: 'Quiero reservar {offer} (USD {price}). ¿Cómo continúo con el pago?', en: 'I want to book {offer} (USD {price}). How do I continue with the payment?', pt: 'Quero reservar {offer} (USD {price}). Como sigo com o pagamento?' },
  checkout_contact: { es: 'Consultar', en: 'Get in touch', pt: 'Consultar' },
  checkout_contact_request: { es: 'Quiero consultar por {offer}. ¿Cómo seguimos?', en: 'I want to ask about {offer}. How do we proceed?', pt: 'Quero consultar sobre {offer}. Como seguimos?' },
  checkout_verifying: { es: 'Verificando el estado informado…', en: 'Checking the reported status…', pt: 'Verificando o status informado…' },
  checkout_approved: { es: 'Mercado Pago informó que el pago fue aprobado. La acreditación definitiva se valida del lado del servidor.', en: 'Mercado Pago reported the payment as approved. Final settlement is validated server-side.', pt: 'O Mercado Pago informou que o pagamento foi aprovado. A confirmação final é validada no servidor.' },
  checkout_pending: { es: 'El pago figura pendiente. Esperá la confirmación de Mercado Pago antes de considerarlo acreditado.', en: 'The payment is still pending. Wait for Mercado Pago confirmation before considering it settled.', pt: 'O pagamento está pendente. Aguarde a confirmação do Mercado Pago antes de considerá-lo concluído.' },
  checkout_rejected: { es: 'El pago no fue aprobado. Podés volver a servicios para intentar nuevamente o contactarnos.', en: 'The payment was not approved. You can return to services to try again or get in touch.', pt: 'O pagamento não foi aprovado. Você pode voltar aos serviços para tentar novamente ou entrar em contato.' },
  checkout_unknown: { es: 'No recibimos un estado verificable en esta vuelta. Si ya pagaste, completá el onboarding con el comprobante para revisarlo.', en: 'We did not receive a verifiable status on this return. If you already paid, complete the onboarding with your receipt so we can review it.', pt: 'Não recebemos um status verificável neste retorno. Se você já pagou, complete o onboarding com o comprovante para revisarmos.' },
  onboarding_cta: { es: 'Completar onboarding', en: 'Complete onboarding', pt: 'Completar onboarding' },
  onboarding_request: { es: 'Ya realicé el pago y quiero coordinar mi servicio.', en: 'I have already paid and I want to schedule my service.', pt: 'Já realizei o pagamento e quero agendar meu serviço.' },
  thanks_eyebrow: { es: 'Retorno de Mercado Pago / Próximo paso', en: 'Mercado Pago return / Next step', pt: 'Retorno do Mercado Pago / Próximo passo' },
  thanks_step_1: { es: 'Compartís el contexto mínimo', en: 'You share the minimum context', pt: 'Você compartilha o contexto mínimo' },
  thanks_step_2: { es: 'Coordinamos la agenda', en: 'We schedule the session', pt: 'Agendamos a sessão' },
  thanks_step_3: { es: 'Recibís la entrega acordada', en: 'You receive the agreed deliverable', pt: 'Você recebe a entrega combinada' },
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'es',
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({
  children,
  initialLang = 'es',
  authoritative = false,
}: {
  children: React.ReactNode;
  /** Language rendered on the server and before the stored preference is read. */
  initialLang?: Language;
  /**
   * Makes the route's language win over the stored preference. Used by the
   * localized /en and /pt routes so a crawler and a first visit always get the
   * language the URL promises. The preference is persisted so the rest of the
   * site follows.
   */
  authoritative?: boolean;
}) {
  const [lang, setLangState] = useState<Language>(initialLang);

  useEffect(() => {
    if (authoritative) {
      setLangState(initialLang);
      localStorage.setItem('language', initialLang);
      document.documentElement.lang = initialLang;
      return;
    }

    const saved = localStorage.getItem('language') as Language | null;
    if (saved === 'en' || saved === 'es' || saved === 'pt') {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, [authoritative, initialLang]);

  function setLang(l: Language) {
    setLangState(l);
    localStorage.setItem('language', l);
    document.documentElement.lang = l;
  }

  function t(key: string): string {
    return translations[key]?.[lang] ?? key;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
