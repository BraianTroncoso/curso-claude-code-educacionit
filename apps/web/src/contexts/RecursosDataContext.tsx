'use client';

/**
 * RecursosDataContext
 *
 * Calculator-specific data (tax brackets, AI models, plazo fijo rates), read
 * from SQLite at build time by the `/recursos` layout (a Server Component)
 * and passed in as `initialData` — no client-side fetch.
 */

import React, { createContext, useContext } from 'react';
import type { TaxParams, TaxScenario, TaxTab, AiModel } from '@/lib/queries/calculatorQueries';

export type { TaxParams, TaxScenario, TaxTab, AiModel };

export interface InitialRecursosData {
  taxParams: TaxParams | null;
  taxScenarios: TaxScenario[];
  taxTabs: TaxTab[];
  aiModels: AiModel[];
  plazoFijoRates: Record<string, number>;
}

export interface RecursosData extends InitialRecursosData {
  /** Always false — data is resolved at build time, there is nothing to wait for. */
  loading: boolean;
  /** Always null — kept for API compatibility with existing consumers. */
  error: Error | null;
}

const EMPTY: RecursosData = {
  taxParams: null,
  taxScenarios: [],
  taxTabs: [],
  aiModels: [],
  plazoFijoRates: {},
  loading: false,
  error: null,
};

const RecursosDataContext = createContext<RecursosData>(EMPTY);

export function RecursosDataProvider({
  initialData,
  children,
}: {
  initialData: InitialRecursosData;
  children: React.ReactNode;
}) {
  const value: RecursosData = { ...initialData, loading: false, error: null };
  return <RecursosDataContext.Provider value={value}>{children}</RecursosDataContext.Provider>;
}

export function useRecursosData(): RecursosData {
  return useContext(RecursosDataContext);
}
