import { RecursosDataProvider } from '@/contexts/RecursosDataContext';
import { fetchTaxData, fetchAiModels, fetchPlazoFijoRates } from '@/lib/queries/calculatorQueries';
import './indec.css';

export default async function RecursosLayout({ children }: { children: React.ReactNode }) {
  const [taxData, aiModels, plazoFijoRates] = await Promise.all([
    fetchTaxData(),
    fetchAiModels(),
    fetchPlazoFijoRates(),
  ]);

  return (
    <RecursosDataProvider
      initialData={{
        taxParams: taxData.params,
        taxScenarios: taxData.scenarios,
        taxTabs: taxData.tabs,
        aiModels,
        plazoFijoRates,
      }}
    >
      {children}
    </RecursosDataProvider>
  );
}
