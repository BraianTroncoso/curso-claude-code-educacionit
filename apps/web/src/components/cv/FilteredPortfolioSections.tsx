'use client';

import { FilterProvider } from '@/contexts/FilterContext';
import Projects from './Projects';
import Skills from './Skills';

export default function FilteredPortfolioSections() {
  return (
    <FilterProvider>
      <Projects />
      <Skills />
    </FilterProvider>
  );
}
