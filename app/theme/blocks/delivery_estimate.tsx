import type { SectionContext, SiteInfo, Translate } from 'ui-kit';
import { Icon, sectionProduct } from 'ui-kit';

// A product section's block: the earliest delivery day for an order placed now, from the theme's delivery rules
// (site.theme_settings, shared with the delivery bar and the delivery cards), and the time left to order for it when
// that is today. Nothing for a product that can't be bought.
export const schema = { label: 'Earliest delivery', icon: 'calendar', fields: [] } as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext };

// ---- delivery rules (the same code in cutoff_bar, the delivery blocks and sections: modules can't share code) ----
// The rules themselves are the theme's own settings (site.theme_settings), one place for the delivery bar, the product
// page and the delivery cards; a value of the wrong kind, or none, is the default.
function rulesOf(site: SiteInfo | undefined) {
  const ts = site?.theme_settings ?? {};
  const text = (id: string, fallback: string) => {
    const v = ts[id];
    return typeof v === 'string' ? v : fallback;
  };
  return { cutoff: text('cutoff_time', '14:00'), next: ts.delivery_day === 'next_day', closed: text('closed_days', 'sun'), dates: text('closed_dates', ''), zone: text('time_zone', '') };
}
const DAY = 86_400_000;
const MARGIN = 15; // minutes before the cutoff that a cached page stops offering today
const CLOSED: Record<string, number[]> = { none: [], sun: [0], sat_sun: [0, 6], sun_mon: [0, 1], mon: [1] };
// The store country's main time zone, when the section names none.
const ZONES: Record<string, string> = {
  US: 'America/New_York', CA: 'America/Toronto', MX: 'America/Mexico_City', BR: 'America/Sao_Paulo', GB: 'Europe/London', IE: 'Europe/Dublin', FR: 'Europe/Paris',
  DE: 'Europe/Berlin', NL: 'Europe/Amsterdam', BE: 'Europe/Brussels', LU: 'Europe/Luxembourg', ES: 'Europe/Madrid', PT: 'Europe/Lisbon', IT: 'Europe/Rome',
  CH: 'Europe/Zurich', AT: 'Europe/Vienna', DK: 'Europe/Copenhagen', SE: 'Europe/Stockholm', NO: 'Europe/Oslo', FI: 'Europe/Helsinki', PL: 'Europe/Warsaw',
  CZ: 'Europe/Prague', GR: 'Europe/Athens', AU: 'Australia/Sydney', NZ: 'Pacific/Auckland', SG: 'Asia/Singapore', HK: 'Asia/Hong_Kong', JP: 'Asia/Tokyo',
  AE: 'Asia/Dubai', IN: 'Asia/Kolkata', ZA: 'Africa/Johannesburg',
};
type Clock = { today: number; minutes: number };
function zoneOk(zone: string) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}
// The store's local date (as a UTC midnight) and the minutes past its midnight, now.
function clockOf(zone: string | undefined, country: string | null | undefined, now: number): Clock {
  const tz = [(zone ?? '').trim(), country ? ZONES[country] ?? '' : '', 'UTC'].find((z) => z !== '' && zoneOk(z)) ?? 'UTC';
  const parts: Record<string, string> = {};
  for (const p of new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(now))) parts[p.type] = p.value;
  return { today: Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)), minutes: (Number(parts.hour) % 24) * 60 + Number(parts.minute) };
}
// "14:00", "14.30", "9" or "09:15": minutes past midnight, else null.
function minutesOf(v: string | undefined): number | null {
  const m = /^\s*(\d{1,2})(?:[:.h](\d{2}))?\s*$/.exec(v ?? '');
  if (!m) return null;
  const h = Number(m[1]);
  const min = m[2] ? Number(m[2]) : 0;
  return h < 24 && min < 60 ? h * 60 + min : null;
}
const datesOf = (v: string | undefined) => new Set([...(v ?? '').matchAll(/(\d{4})-(\d{2})-(\d{2})/g)].map((m) => Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))));
function fmt(locale: string | undefined, o: Intl.DateTimeFormatOptions, at: number) {
  try {
    return new Intl.DateTimeFormat(locale || 'en-US', { ...o, timeZone: 'UTC' }).format(new Date(at));
  } catch {
    return new Intl.DateTimeFormat('en-US', { ...o, timeZone: 'UTC' }).format(new Date(at));
  }
}
// ---- end of the delivery rules ----

type Day = { at: number; offset: number };
// The next `count` delivery days for an order placed now: open days from today plus the lead (one more after the cutoff
// or within MARGIN minutes of it), within 90 days.
function deliveryDays(site: SiteInfo | undefined, count: number): { days: Day[]; clock: Clock; cutoff: number } | null {
  const rules = rulesOf(site);
  const cutoff = minutesOf(rules.cutoff);
  if (cutoff === null) return null;
  const clock = clockOf(rules.zone, site?.store.country, Date.now());
  const closedDays = CLOSED[rules.closed] ?? [];
  const closedDates = datesOf(rules.dates);
  const open = (day: number) => !closedDays.includes(new Date(day).getUTCDay()) && !closedDates.has(day);
  const late = !open(clock.today) || clock.minutes >= cutoff - MARGIN;
  const days: Day[] = [];
  for (let i = (rules.next ? 1 : 0) + (late ? 1 : 0); i < 90 && days.length < count; i++) {
    if (open(clock.today + i * DAY)) days.push({ at: clock.today + i * DAY, offset: i });
  }
  return { days, clock, cutoff };
}

export default function DeliveryEstimate({ t, site, section }: Props) {
  const item = sectionProduct(section);
  if (!item?.available) return null;
  const plan = deliveryDays(site, 1);
  const first = plan && plan.days.length ? plan.days[0] : null;
  if (!plan || !first) return null;
  const day = first.offset === 0 ? t('cutoff.today') : first.offset === 1 ? t('cutoff.tomorrow') : t('cutoff.on_day', { day: fmt(site?.locale, { weekday: 'long', day: 'numeric', month: 'long' }, first.at) });
  const left = first.offset === 0 ? plan.cutoff - plan.clock.minutes : 0;
  const rounded = Math.floor(left / 10) * 10;
  const leftText = left >= MARGIN && left <= 360 ? (rounded >= 60 ? t('cutoff.hours', { hours: Math.floor(rounded / 60), minutes: rounded % 60 }) : t('cutoff.minutes', { minutes: rounded })) : '';
  return (
    <p className="fl-when">
      <Icon name="truck" size={20} />
      <span>
        <strong>{t('gifting.earliest', { day })}</strong>
        {leftText ? <span>{` · ${t('gifting.order_within', { time: leftText })}`}</span> : null}
      </span>
    </p>
  );
}
