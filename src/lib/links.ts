// Cross-links between guides, indicator pages and the release calendar (computed from slugs; no manual lists).
import { indicators } from './indicators';

const RULES: [RegExp, string[]][] = [
  [/core/, ['core-cpi']],
  [/\bcpi\b|cpi-|inflation|i-bonds|pce/, ['cpi']],
  [/hicp|euro-area-inflation/, ['euro-area-inflation']],
  [/ecb|estr|euro-area-borrowers/, ['ecb-interest-rates']],
  [/unemployment|u3|u6|sahm|labor-force|household-vs/, ['unemployment-rate']],
  [/payroll|jobs-report|household-vs|establishment|jolts/, ['nonfarm-payrolls']],
  [/wage|earnings|employment-cost/, ['average-hourly-earnings']],
  [/treasury|yield|mortgage|bills|fomc|federal-funds|business-loan/, ['treasury-yield-curve']],
];

/** Indicator slugs relevant to a guide: its front-matter list, indicators that list it, then slug keywords. */
export function guideIndicators(id: string, declared: string[] = []): string[] {
  const out = new Set<string>(declared);
  for (const i of indicators) if (i.guides.includes(id)) out.add(i.slug);
  for (const [re, slugs] of RULES) if (re.test(id)) slugs.forEach((s) => out.add(s));
  return [...out].filter((s) => indicators.some((i) => i.slug === s)).slice(0, 4);
}

/** Guides relevant to an indicator page, newest first, excluding ones already listed. */
export function indicatorGuides(slug: string, guides: { id: string; data: any }[], exclude: string[] = [], n = 5) {
  return guides
    .filter((g) => g.data.status === 'published' && !exclude.includes(g.id) && guideIndicators(g.id, g.data.indicators).includes(slug))
    .sort((a, b) => +b.data.updated - +a.data.updated)
    .slice(0, n);
}

/** Release-date page for an indicator, when one exists. */
export function releasePage(slug: string): { href: string; label: string; ics: string } | null {
  if (slug === 'cpi' || slug === 'core-cpi') return { href: '/calendar/us-cpi-release/', label: 'Next CPI release date', ics: '/ics/cpi.ics' };
  if (['unemployment-rate', 'nonfarm-payrolls', 'average-hourly-earnings'].includes(slug)) return { href: '/calendar/us-jobs-report-release/', label: 'Next jobs report date', ics: '/ics/jobs-report.ics' };
  return null;
}
