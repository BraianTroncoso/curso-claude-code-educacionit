import { db } from '@/lib/sqlite';
import {
  FRONTIER_AI_MODELS,
  FRONTIER_AI_PRICING_VERIFIED_AT,
  type AiModel,
} from '@/data/frontierAiModels';

export type { AiModel } from '@/data/frontierAiModels';

export interface TaxBracket {
  limite: number;
  fijo: number;
  pct: number;
}

export interface TaxParams {
  period: string;
  gni: number;
  deduccion_especial: number;
  conyuge: number;
  hijo: number;
  hijo_incapacitado: number;
  aportes_pct: number;
  aportes_base_min: number;
  aportes_base_max: number;
  alquiler_pct: number;
  alquiler_tope: number;
  hipotecario_tope: number;
  medicos_pct: number;
  gn_tope_pct: number;
  educacion_tope: number;
  seguro_vida_tope: number;
  sepelio_tope: number;
  escala: TaxBracket[];
}

export interface TaxScenario {
  labelEs: string;
  labelEn: string;
  salaryLabelEs: string;
  salaryLabelEn: string;
  grossSalary: number;
  conyuge: boolean;
  hijos: number;
  hijosIncap: number;
  alquiler: number;
  alquilerAnual: boolean;
  extraIncome: number;
  includeSac: boolean;
  colorClass: string;
}

export interface TaxTab {
  tabId: string;
  labelEs: string;
  labelEn: string;
  titleEs: string;
  titleEn: string;
  contentEs: string;
  contentEn: string;
  formulaEs: string;
  formulaEn: string;
}

export async function fetchTaxData(): Promise<{
  params: TaxParams;
  scenarios: TaxScenario[];
  tabs: TaxTab[];
}> {
  const p = db.prepare('SELECT * FROM tax_calculator_params ORDER BY id LIMIT 1').get() as any;
  const brackets = db.prepare('SELECT * FROM tax_scale_brackets ORDER BY bracket_order').all() as any[];
  const scenarios = db.prepare('SELECT * FROM tax_scenarios ORDER BY sort_order').all() as any[];
  const tabs = db.prepare('SELECT * FROM tax_tabs ORDER BY sort_order').all() as any[];

  const params: TaxParams = {
    period: p.period,
    gni: Number(p.gni),
    deduccion_especial: Number(p.deduccion_especial),
    conyuge: Number(p.conyuge),
    hijo: Number(p.hijo),
    hijo_incapacitado: Number(p.hijo_incapacitado),
    aportes_pct: Number(p.aportes_pct),
    aportes_base_min: Number(p.aportes_base_min),
    aportes_base_max: Number(p.aportes_base_max),
    alquiler_pct: Number(p.alquiler_pct),
    alquiler_tope: Number(p.alquiler_tope),
    hipotecario_tope: Number(p.hipotecario_tope),
    medicos_pct: Number(p.medicos_pct),
    gn_tope_pct: Number(p.gn_tope_pct),
    educacion_tope: Number(p.educacion_tope),
    seguro_vida_tope: Number(p.seguro_vida_tope),
    sepelio_tope: Number(p.sepelio_tope),
    escala: brackets
      .filter((b) => b.params_id === p.id)
      .map((b) => ({ limite: Number(b.limit_amount), fijo: Number(b.fixed_amount), pct: Number(b.pct) })),
  };

  const parsedScenarios: TaxScenario[] = scenarios.map((s) => ({
    labelEs: s.label_es,
    labelEn: s.label_en,
    salaryLabelEs: s.salary_label_es,
    salaryLabelEn: s.salary_label_en,
    grossSalary: Number(s.gross_salary),
    conyuge: Boolean(s.conyuge),
    hijos: s.hijos,
    hijosIncap: s.hijos_incap,
    alquiler: Number(s.alquiler),
    alquilerAnual: Boolean(s.alquiler_anual),
    extraIncome: Number(s.extra_income),
    includeSac: Boolean(s.include_sac),
    colorClass: s.color_class,
  }));

  const parsedTabs: TaxTab[] = tabs.map((t) => ({
    tabId: t.tab_id,
    labelEs: t.label_es,
    labelEn: t.label_en,
    titleEs: t.title_es,
    titleEn: t.title_en,
    contentEs: t.content_es,
    contentEn: t.content_en,
    formulaEs: t.formula_es,
    formulaEn: t.formula_en,
  }));

  return { params, scenarios: parsedScenarios, tabs: parsedTabs };
}

export async function fetchAiModels(): Promise<AiModel[]> {
  const fallbackModels = () => FRONTIER_AI_MODELS.map((model) => ({ ...model }));
  const data = db.prepare('SELECT * FROM ai_models ORDER BY sort_order').all() as any[];

  const currentFrontierModels = data.filter((model) => (
    Boolean(model.is_frontier)
    && typeof model.pricing_verified_at === 'string'
    && model.pricing_verified_at >= FRONTIER_AI_PRICING_VERIFIED_AT
  ));

  if (currentFrontierModels.length !== FRONTIER_AI_MODELS.length) {
    return fallbackModels();
  }

  const parsedModels = currentFrontierModels.map((m) => ({
    name: m.name,
    provider: m.provider,
    inputPer1M: Number(m.input_per_1m),
    outputPer1M: Number(m.output_per_1m),
    color: m.color_class ?? 'text-gray-300',
  }));

  const hasInvalidPrices = parsedModels.some((model) => (
    !Number.isFinite(model.inputPer1M)
    || !Number.isFinite(model.outputPer1M)
    || model.inputPer1M < 0
    || model.outputPer1M < 0
  ));

  return hasInvalidPrices ? fallbackModels() : parsedModels;
}

export async function fetchPlazoFijoRates(): Promise<Record<string, number>> {
  const rows = db.prepare('SELECT period, monthly_rate FROM plazo_fijo_rates ORDER BY period').all() as any[];
  const result: Record<string, number> = {};
  for (const row of rows) {
    result[row.period] = Number(row.monthly_rate);
  }
  return result;
}
