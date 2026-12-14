import type { ProductData, SectionContext, SiteInfo, Translate } from 'ui-kit';
import { pricesHiddenFor, ProductOptions, sectionProduct } from 'ui-kit';

// A product section's block: the product's options (sizes, colors, text and add-on choices) in the column's product
// form, with one florist step: when the product has a text option named like `date_option` ("Delivery date"), it offers
// the next delivery days as pills instead of a text box (a select for 14 or 30 days). Each pill's value is the full date
// ("Saturday, November 15, 2026"), which Swell keeps on the order line as that option's text; today is offered only up
// to a quarter of an hour before the cutoff (a cached page may be a few minutes old). The delivery rules are the
// theme's own settings (site.theme_settings), shared with the delivery bar and the delivery cards. Nothing for a
// product without options.
export const schema = {
  label: 'Options and delivery day',
  icon: 'calendar',
  fields: [
    { id: 'date_option', type: 'text', label: 'Product option holding the delivery date', help: 'Use a text option.', default: 'Delivery date' },
    { id: 'date_days', type: 'select', label: 'Delivery days offered', help: 'With 7 days they show as pills. With more, they show as a list.', options: ['7', '14', '30'], default: '7' },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext; date_option?: string; date_days?: string };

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

// The product with its delivery date option (a text option of that name) turned into the delivery days, as choices
// ProductForm draws as pills (a select past 8): each value the full date the order keeps, each name what the pill says.
function withDates(item: ProductData, name: string, days: { value: string; label: string }[]): ProductData {
  const key = name.trim().toLowerCase();
  const options = Array.isArray(item.options) ? item.options.slice() : [];
  const at = key && days.length ? options.findIndex((o) => o && o.input === 'text' && typeof o.name === 'string' && o.name.trim().toLowerCase() === key) : -1;
  if (at < 0) return item;
  const choices = days.map((d) => ({ id: d.value, name: d.label, selected: false, available: true, url: item.url, price_delta: null }));
  options[at] = { ...options[at], input: 'choice' as const, values: choices.map((c) => c.name), choices };
  return { ...item, options };
}

export default function GiftOptions({ t, site, section, date_option, date_days }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const locale = site?.locale;
  const pill = (d: Day) => (d.offset === 0 ? t('gifting.pill_today') : d.offset === 1 ? t('gifting.pill_tomorrow') : fmt(locale, { weekday: 'short', day: 'numeric', month: 'short' }, d.at))
    || fmt(locale, { weekday: 'short', day: 'numeric', month: 'short' }, d.at);
  const days = (deliveryDays(site, Number(date_days) || 7)?.days ?? []).map((d) => ({ value: fmt(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }, d.at), label: pill(d) }));
  return (
    <ProductOptions
      product={withDates(item, date_option ?? 'Delivery date', days)} labels={{ unavailable: t('product.unavailable') }}
      pricesHidden={pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page })}
    />
  );
}
