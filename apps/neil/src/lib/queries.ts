/**
 * Neil SQLite query functions — typed, read-only.
 * neil_config stores main config as JSON text columns.
 * neil_product_categories / neil_product_models store structured product data.
 * neil_translations stores all i18n key-value pairs.
 */
import { db } from '@/lib/sqlite';
import contentData from '@/data/content.json';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type NeilConfig = Record<string, any>;
export type NeilTranslations = Record<string, Record<string, string>>;

export interface NeilProductModel {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  image: string;
  features: string[];
  badge?: string;
  specs?: Record<string, string>;
  sortOrder: number;
}

export interface NeilProductCategory {
  id: string;
  icon: string;
  image: string;
  sortOrder: number;
  models: NeilProductModel[];
}

const NEIL_CONFIG_JSON_COLUMNS = [
  'meta',
  'brand',
  'hero',
  'flags',
  'pre_cooling',
  'europe',
  'contact',
  'footer',
  'automations',
  'sales_proposal',
] as const;

// Category images from local content.json (neil_product_categories table lacks image column)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CATEGORY_IMAGES: Map<string, string> = new Map(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ((contentData as any).products?.categories ?? []).map((c: any) => [c.id, c.image ?? ''])
);

export async function fetchNeilConfig(): Promise<NeilConfig> {
  const row = db.prepare('SELECT * FROM neil_config WHERE id = 1').get() as any;
  const result: NeilConfig = {};
  for (const col of NEIL_CONFIG_JSON_COLUMNS) {
    result[col] = JSON.parse(row[col]);
  }
  return result;
}

export async function fetchNeilProducts(): Promise<NeilProductCategory[]> {
  const cats = db.prepare('SELECT * FROM neil_product_categories ORDER BY sort_order').all() as any[];
  const models = db.prepare('SELECT * FROM neil_product_models ORDER BY sort_order').all() as any[];

  const modelsByCategory = new Map<string, NeilProductModel[]>();
  for (const m of models) {
    if (!modelsByCategory.has(m.category_id)) modelsByCategory.set(m.category_id, []);
    modelsByCategory.get(m.category_id)!.push({
      id: m.id,
      categoryId: m.category_id,
      name: m.name,
      description: m.description,
      image: m.image,
      features: m.features ? JSON.parse(m.features) : [],
      badge: m.badge ?? undefined,
      specs: m.specs ? JSON.parse(m.specs) : undefined,
      sortOrder: m.sort_order,
    });
  }

  return cats.map((c) => ({
    id: c.id,
    icon: c.icon ?? '',
    image: c.image ?? CATEGORY_IMAGES.get(c.id) ?? '',
    sortOrder: c.sort_order,
    models: modelsByCategory.get(c.id) ?? [],
  }));
}

/**
 * Converts flat dot-notation keys to a nested object.
 * e.g. { 'nav.products': 'Productos' } → { nav: { products: 'Productos' } }
 */
function unflatten(flatMap: Record<string, string>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(flatMap)) {
    const parts = key.split('.');
    let current = result;
    for (let i = 0; i < parts.length - 1; i++) {
      if (typeof current[parts[i]] !== 'object' || current[parts[i]] === null) {
        current[parts[i]] = {};
      }
      current = current[parts[i]] as Record<string, unknown>;
    }
    current[parts[parts.length - 1]] = value;
  }
  return result;
}

export async function fetchNeilTranslations(): Promise<NeilTranslations> {
  const rows = db.prepare('SELECT lang, key, value FROM neil_translations ORDER BY id').all() as any[];

  // Build flat maps per language first, then unflatten to nested objects
  const flat: Record<string, Record<string, string>> = {};
  for (const row of rows) {
    if (!flat[row.lang]) flat[row.lang] = {};
    flat[row.lang][row.key] = row.value;
  }

  const result: NeilTranslations = {};
  for (const [lang, flatMap] of Object.entries(flat)) {
    result[lang] = unflatten(flatMap) as Record<string, string>;
  }
  return result;
}
