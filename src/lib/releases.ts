// Release-day helpers: prior vs latest actual per tracked release, ET -> KST times, and "what changed" items.
// Everything here is read from the repo data files (src/data/*.json). No consensus or forecast figures exist in
// the repo, so none are shown.
import bls from '../data/bls.json';
import treasury from '../data/treasury.json';
import ecb from '../data/ecb.json';
import calendar from '../data/calendar.json';
import { pctChange, diff, shiftMonth, shortMonth, longDate, fmt, signed } from './calc.mjs';
import { todayET, nowET } from './dates';

type Obs = { date: string; value: number; preliminary?: boolean };
export type Ev = { agency: string; title: string; date: string; timeET: string; major: boolean; label?: string };
export const events = (calendar.events as Ev[]).slice().sort((a, b) => `${a.date}T${a.timeET}`.localeCompare(`${b.date}T${b.timeET}`));

/** UTC instant of an Eastern wall-clock time (handles EST/EDT). */
export function etToUtc(date: string, timeET: string): Date {
  for (const off of [-5, -4]) {
    const d = new Date(`${date}T${timeET}:00Z`);
    d.setUTCHours(d.getUTCHours() - off);
    const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
    const g = (t: string) => p.find((x) => x.type === t)!.value;
    if (`${g('year')}-${g('month')}-${g('day')}T${g('hour').replace('24', '00')}:${g('minute')}` === `${date}T${timeET}`) return d;
  }
  const d = new Date(`${date}T${timeET}:00Z`); d.setUTCHours(d.getUTCHours() + 5); return d;
}
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** KST wall time for an ET release, e.g. { date: '2026-12-10', time: '22:30', label: '22:30 KST' } (date shown when it differs). */
export function kst(date: string, timeET: string) {
  const u = etToUtc(date, timeET);
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(u);
  const g = (t: string) => p.find((x) => x.type === t)!.value;
  const kd = `${g('year')}-${g('month')}-${g('day')}`, kt = `${g('hour').replace('24', '00')}:${g('minute')}`;
  return { date: kd, time: kt, label: kd === date ? `${kt} KST` : `${MON[+kd.slice(5, 7) - 1]} ${+kd.slice(8)} ${kt} KST` };
}

const S = (id: string) => ((bls.series as any)[id]?.observations ?? []) as Obs[];
const lastOf = <T,>(a: T[]) => a[a.length - 1];

export type Reading = { label: string; indicator: string; unit: string; period: string; priorPeriod: string; actual: number | null; prior: number | null; d: number; changeUnit: string };
export const show = (v: number | null, d: number, unit: string, sign = false) => (v == null || !Number.isFinite(v) ? 'n/a' : `${sign ? signed(v, d) : fmt(v, d)}${unit}`);
export const showChange = (r: Reading) => (r.actual == null || r.prior == null ? 'n/a' : `${signed(+(r.actual - r.prior).toFixed(r.d) + 0, r.d)}${r.changeUnit}`);

function monthly(label: string, indicator: string, obs: Obs[], f: (p: string) => number | null, unit: string, d: number, changeUnit = ' pt'): Reading | null {
  if (!obs.length) return null;
  const p = lastOf(obs).date, q = shiftMonth(p, -1);
  return { label, indicator, unit, period: shortMonth(p), priorPeriod: shortMonth(q), actual: f(p), prior: f(q), d, changeUnit };
}

/** Readings per release title (latest data on file vs the month before). */
export function readingsFor(title: string): Reading[] {
  const out: (Reading | null)[] = [];
  if (title === 'Consumer Price Index') {
    const n = S('CUUR0000SA0'), s = S('CUSR0000SA0'), cn = S('CUUR0000SA0L1E'), cs = S('CUSR0000SA0L1E');
    out.push(monthly('CPI, 1-month % (SA)', 'cpi', s, (p) => pctChange(s, p, 1), '%', 1));
    out.push(monthly('CPI, 12-month %', 'cpi', n, (p) => pctChange(n, p, 12), '%', 1));
    out.push(monthly('Core CPI, 1-month % (SA)', 'core-cpi', cs, (p) => pctChange(cs, p, 1), '%', 1));
    out.push(monthly('Core CPI, 12-month %', 'core-cpi', cn, (p) => pctChange(cn, p, 12), '%', 1));
  } else if (title === 'Employment Situation') {
    const pay = S('CES0000000001'), ur = S('LNS14000000'), ahe = S('CES0500000003');
    out.push(monthly('Nonfarm payrolls, monthly change', 'nonfarm-payrolls', pay, (p) => diff(pay, p, 1), 'k', 0, 'k'));
    out.push(monthly('Unemployment rate', 'unemployment-rate', ur, (p) => ur.find((o) => o.date === p)?.value ?? null, '%', 1));
    out.push(monthly('Average hourly earnings, 1-month %', 'average-hourly-earnings', ahe, (p) => pctChange(ahe, p, 1), '%', 1));
  }
  return out.filter((r): r is Reading => !!r);
}

/** Euro-area figures on file (no Eurostat/ECB events are on our calendar). */
export function euroReadings(): Reading[] {
  const h = ((ecb as any).hicp.observations as Obs[]);
  const out: Reading[] = [];
  const r = monthly('Euro area HICP, annual %', 'euro-area-inflation', h, (p) => h.find((o) => o.date === p)?.value ?? null, '%', 1);
  if (r) out.push(r);
  return out;
}

const now = nowET();
const today = todayET();
export const isPast = (e: Ev) => `${e.date}T${e.timeET}` <= now;
export const lastEvent = (title: string) => [...events].reverse().find((e) => e.title === title && isPast(e)) ?? null;
export const nextEvent = (title: string) => events.find((e) => e.title === title && !isPast(e)) ?? null;

/** True when the data on file covers the month that `e` publishes (release month − 1) and was retrieved after it. */
export function reflects(e: Ev): boolean {
  const rs = readingsFor(e.title);
  if (!rs.length) return false;
  const asOf = Date.parse((bls as any).asOf);
  const want = shortMonth(shiftMonth(e.date.slice(0, 7), -1));
  return asOf >= etToUtc(e.date, e.timeET).getTime() && rs.some((r) => r.period === want);
}

export const TRACKED = [
  { title: 'Consumer Price Index', short: 'CPI', page: '/indicators/cpi/', cal: '/calendar/us-cpi-release/', ics: '/ics/cpi.ics' },
  { title: 'Employment Situation', short: 'Jobs report', page: '/indicators/nonfarm-payrolls/', cal: '/calendar/us-jobs-report-release/', ics: '/ics/jobs-report.ics' },
] as const;

/** Day-over-day change in Treasury par yields from the daily snapshot. */
export function treasuryMove() {
  const d = (treasury as any).recentDaily as any[];
  if (!d || d.length < 2) return null;
  const a = d[d.length - 1], b = d[d.length - 2];
  const pick = (k: string) => (a[k] != null && b[k] != null ? { k, v: a[k] as number, prev: b[k] as number } : null);
  return { date: a.date as string, prevDate: b.date as string, tenors: ['2 Yr', '10 Yr', '30 Yr'].map(pick).filter(Boolean) as { k: string; v: number; prev: number }[] };
}

export const daysBetween = (a: string, b: string) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
export const dueTag = (date: string) => { const n = daysBetween(today, date); return n === 0 ? 'Due today' : n > 0 && n <= 7 ? (n === 1 ? 'Tomorrow' : `In ${n} days`) : ''; };
export const etStamp = (iso: string) => {
  const d = new Date(iso);
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
  return `${p} ET`;
};
export { today, now, longDate };
