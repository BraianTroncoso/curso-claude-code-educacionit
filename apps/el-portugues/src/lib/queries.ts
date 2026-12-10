/**
 * El Portugués SQLite query functions — typed, read-only.
 * ep_config stores all site configuration as JSON text columns.
 * ep_history_timeline stores bilingual timeline entries.
 */
import { db } from '@/lib/sqlite';
import type { SiteContent, EpTimelineEntry } from '@/types/content';
import { trackAppError } from '@/lib/gtag';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type EpConfig = Record<string, any>;

const EP_CONFIG_JSON_COLUMNS = [
  'meta',
  'brand',
  'hero',
  'about',
  'services',
  'quality',
  'values_section',
  'contact',
  'footer',
  'automations',
  'sales_proposal',
] as const;

export async function fetchEpConfig(): Promise<EpConfig | null> {
  try {
    const row = db.prepare('SELECT * FROM ep_config WHERE id = 1').get() as any;
    const result: EpConfig = {};
    for (const col of EP_CONFIG_JSON_COLUMNS) {
      result[col] = JSON.parse(row[col]);
    }
    return result;
  } catch {
    trackAppError('ep_config', 'load', 'query_failed', true);
    return null;
  }
}

/**
 * Convert ep_config columns to the SiteContent shape.
 * Falls back to null if any field is missing.
 */
export function mapEpConfigToSiteContent(cfg: EpConfig | null): Partial<SiteContent> | null {
  if (!cfg) return null;
  return cfg as Partial<SiteContent>;
}

/**
 * Fetch the history timeline from the ep_history_timeline table.
 * Returns bilingual entries ordered by sort_order.
 */
export async function fetchEpHistoryTimeline(): Promise<EpTimelineEntry[]> {
  try {
    const rows = db
      .prepare('SELECT id, year, title_es, title_en, description_es, description_en, sort_order FROM ep_history_timeline ORDER BY sort_order')
      .all() as any[];

    return rows.map((r) => ({
      id: r.id as number,
      year: r.year as string,
      title: {
        es: (r.title_es as string) ?? '',
        en: (r.title_en as string) ?? '',
      },
      description: {
        es: (r.description_es as string) ?? '',
        en: (r.description_en as string) ?? '',
      },
      sortOrder: r.sort_order as number,
    }));
  } catch {
    trackAppError('ep_timeline', 'load', 'query_failed', true);
    return [];
  }
}
