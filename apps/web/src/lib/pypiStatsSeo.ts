import type { Metadata } from 'next';
import type { Language } from '@/contexts/LanguageContext';
import { buildLocalizedMetadata } from '@/lib/localizedMetadata';

export const PYPI_STATS_PATH = '/recursos/pypi-stats/';

const COPY = {
  es: {
    title: 'Paquetes de PyPI de EducacionIT en números | Descargas y evolución',
    description: 'Descargas diarias, versión y actividad de GitHub de los paquetes de Python que publica EducacionIT en PyPI, con datos abiertos de pypistats.org y una nota honesta de qué significan las cifras.',
    ogTitle: 'Paquetes de PyPI de EducacionIT, en números',
    ogDescription: 'Descargas diarias y evolución de ia-router y de los otros paquetes de Python de EducacionIT. Datos abiertos, actualizados a diario.',
    keywords: ['descargas pypi', 'estadísticas pypi', 'ia-router descargas', 'paquetes python open source', 'pypistats'],
  },
  en: {
    title: 'EducacionIT PyPI packages in numbers | Downloads and trends',
    description: 'Daily downloads, version and GitHub activity of the Python packages EducacionIT publishes on PyPI, with open data from pypistats.org and an honest note on what the numbers mean.',
    ogTitle: 'EducacionIT PyPI packages, in numbers',
    ogDescription: 'Daily downloads and trends for ia-router and the other EducacionIT Python packages. Open data, refreshed daily.',
    keywords: ['pypi downloads', 'pypi statistics', 'ia-router downloads', 'open source python packages', 'pypistats'],
  },
  pt: {
    title: 'Pacotes PyPI da EducacionIT em números | Downloads e evolução',
    description: 'Downloads diários, versão e atividade no GitHub dos pacotes Python que a EducacionIT publica no PyPI, com dados abertos do pypistats.org e uma nota honesta sobre o que os números significam.',
    ogTitle: 'Pacotes PyPI da EducacionIT, em números',
    ogDescription: 'Downloads diários e evolução do ia-router e dos outros pacotes Python da EducacionIT. Dados abertos, atualizados diariamente.',
    keywords: ['downloads pypi', 'estatísticas pypi', 'downloads ia-router', 'pacotes python open source', 'pypistats'],
  },
} as const;

export function pypiStatsMetadata(lang: Language): Metadata {
  const c = COPY[lang];
  const base = buildLocalizedMetadata({ path: PYPI_STATS_PATH, locale: lang, title: c.title, description: c.description, openGraphTitle: c.ogTitle, openGraphDescription: c.ogDescription });
  return { ...base, keywords: [...c.keywords] };
}
