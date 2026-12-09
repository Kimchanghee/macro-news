// iCalendar feeds built from src/data/calendar.json (BLS schedule + FOMC calendar). Upcoming events only.
import type { APIRoute } from 'astro';
import calendar from '../../data/calendar.json';
import site from '../../site.config';
import { events, etToUtc } from '../../lib/releases';
import { todayET, eventLink } from '../../lib/dates';
import { addDays } from '../../lib/calc.mjs';

const FEEDS: Record<string, { name: string; pick: (t: string, major: boolean) => boolean }> = {
  'all-major': { name: 'Macro Release Desk: major U.S. releases and FOMC', pick: (_t, m) => m },
  cpi: { name: 'Macro Release Desk: U.S. CPI release dates', pick: (t) => t === 'Consumer Price Index' },
  'jobs-report': { name: 'Macro Release Desk: U.S. jobs report dates', pick: (t) => t === 'Employment Situation' },
  fomc: { name: 'Macro Release Desk: FOMC decision dates', pick: (t) => t.startsWith('FOMC') },
};
export function getStaticPaths() { return Object.keys(FEEDS).map((feed) => ({ params: { feed } })); }

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const fold = (line: string) => { const out: string[] = []; let s = line; while (Buffer.byteLength(s) > 74) { let n = 74; while (Buffer.byteLength(s.slice(0, n)) > 74) n--; out.push(s.slice(0, n)); s = ' ' + s.slice(n); } out.push(s); return out.join('\r\n'); };
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const GET: APIRoute = ({ params }) => {
  const f = FEEDS[params.feed as string];
  const from = addDays(todayET(), -1);
  const dtstamp = stamp(new Date((calendar as any).asOf));
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${site.name}//Release calendar//EN`, 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${esc(f.name)}`, 'X-WR-TIMEZONE:America/New_York', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D'];
  for (const e of events.filter((x) => x.date >= from && f.pick(x.title, x.major))) {
    const start = etToUtc(e.date, e.timeET);
    const end = new Date(start.getTime() + 15 * 60e3);
    const link = `${site.url}${eventLink(e.title) ?? '/calendar/'}`;
    const src = e.agency === 'Federal Reserve' ? 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm' : 'https://www.bls.gov/schedule/news_release/';
    lines.push('BEGIN:VEVENT', `UID:${e.date}-${slug(e.title)}@${site.domain}`, `DTSTAMP:${dtstamp}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
      fold(`SUMMARY:${esc(`${e.title}${e.label ? ` (${e.label})` : ''} — ${e.agency}`)}`),
      fold(`DESCRIPTION:${esc(`Scheduled ${e.timeET} ET release from the published ${e.agency} calendar. Agencies can reschedule; confirm at ${src}. Latest figures: ${link}`)}`),
      fold(`URL:${link}`), 'TRANSP:TRANSPARENT', 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return new Response(lines.join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
