import { Icon, safeUrl, sectionColours } from 'ui-kit';
import type { SiteInfo, Translate } from 'ui-kit';

// The delivery cutoff, above the header on every page. From the theme's delivery rules (its own settings: cutoff_time,
// delivery_day, closed_days, closed_dates, time_zone), in the store's time zone at the
// moment the page is drawn: before the cutoff on an open day, "Order within 2h 10m for delivery today" (rounded down to
// ten minutes) or, more than six hours or less than a quarter of an hour before it, "Order by 2:00 PM for delivery
// today"; after it, or on a closed day, "Order now for delivery tomorrow / on Monday". Next-day stores say the next open
// day instead of today. Pages are cached for up to a few minutes, so the time is never finer than ten minutes and the
// countdown stops a quarter of an hour early (the rule itself, "by 2:00 PM", stays true). Then the store-wide
// announcement (theme settings) and the section's own line, each with its link. Without a cutoff, only those.
export const schema = {
  label: 'Delivery cutoff bar',
  fields: [
    { id: 'message', type: 'text', label: 'Your own line after it', help: 'For example, a delivery fee.' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'Delivery & pickup' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/pages/delivery' },
    { id: 'show_announcement', type: 'select', label: 'Store-wide announcement', help: 'Set in the theme settings.', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Color', options: ['peony', 'stem', 'blush', 'leaf'], default: 'peony' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-bar { font-size: var(--uk-text-xs); line-height: 1.35; }
& .fl-bar a { color: inherit; font-weight: 700; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
& .fl-bar a:hover { text-decoration-thickness: 2px; }
& .fl-bar-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; column-gap: 18px; row-gap: 2px; padding: 9px 0; text-align: center; }
& .fl-bar-item { display: inline-flex; align-items: center; gap: 8px; }
& .fl-bar-item + .fl-bar-item::before { content: ""; width: 4px; height: 4px; margin-inline-end: 10px; border-radius: 50%; background: currentColor; opacity: .55; }
& .fl-bar-main { font-weight: 600; letter-spacing: .01em; }
& .fl-bar-time { font-variant-numeric: tabular-nums; }
@media (max-width: 640px) {
  & .fl-bar-row { flex-direction: column; padding: 8px 0; }
  & .fl-bar-item + .fl-bar-item::before { display: none; }
  & .fl-bar-extra { flex-wrap: wrap; justify-content: center; row-gap: 0; opacity: .9; }
}
`;

type Props = {
  t: Translate; site?: SiteInfo;
  message?: string; link_label?: string; link_href?: string;
  show_announcement?: string; tone?: string; background_colour?: string; text_colour?: string;
};

// ---- delivery rules (the same code in cutoff_bar, delivery_info and the gift_options and delivery_estimate blocks: modules can't share code) ----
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
const MARGIN = 15; // minutes before the cutoff that a cached page stops counting down
const SLOT = '[[time]]'; // where the sentence puts the countdown, drawn in its own span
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
// The first open day from `from` days after today, within 60 days, else null.
function firstOpen(clock: Clock, from: number, open: (day: number) => boolean): number | null {
  for (let i = from; i < 60; i++) if (open(clock.today + i * DAY)) return clock.today + i * DAY;
  return null;
}
function fmt(locale: string | undefined, o: Intl.DateTimeFormatOptions, at: number) {
  try {
    return new Intl.DateTimeFormat(locale || 'en-US', { ...o, timeZone: 'UTC' }).format(new Date(at));
  } catch {
    return new Intl.DateTimeFormat('en-US', { ...o, timeZone: 'UTC' }).format(new Date(at));
  }
}
// ---- end of the delivery rules ----

const TONES: Record<string, { background: string; color: string }> = {
  peony: { background: 'var(--uk-color-accent-strong)', color: 'var(--uk-color-on-accent)' },
  stem: { background: 'var(--uk-color-heading)', color: 'var(--uk-color-bg)' },
  blush: { background: 'var(--uk-color-muted-bg)', color: 'var(--uk-color-ink)' },
  leaf: { background: 'var(--uk-color-success)', color: 'var(--uk-color-bg)' },
};

export default function CutoffBar(p: Props) {
  const { t, site } = p;
  const locale = site?.locale;
  const rules = rulesOf(site);
  const cutoff = minutesOf(rules.cutoff);
  let text = '';
  let time = '';
  if (cutoff !== null) {
    const clock = clockOf(rules.zone, site?.store.country, Date.now());
    const closedDays = CLOSED[rules.closed] ?? [];
    const closedDates = datesOf(rules.dates);
    const open = (day: number) => !closedDays.includes(new Date(day).getUTCDay()) && !closedDates.has(day);
    const lead = rules.next ? 1 : 0;
    const dayWord = (day: number) => {
      const n = Math.round((day - clock.today) / DAY);
      if (n === 0) return t('cutoff.today');
      if (n === 1) return t('cutoff.tomorrow');
      return t('cutoff.on_day', { day: n < 7 ? fmt(locale, { weekday: 'long' }, day) : fmt(locale, { weekday: 'short', day: 'numeric', month: 'short' }, day) });
    };
    const before = open(clock.today) && clock.minutes < cutoff;
    const day = firstOpen(clock, before ? lead : lead + 1, open);
    if (day !== null && before) {
      const left = cutoff - clock.minutes;
      if (left >= MARGIN && left <= 360) {
        const rounded = Math.floor(left / 10) * 10;
        time = rounded >= 60 ? t('cutoff.hours', { hours: Math.floor(rounded / 60), minutes: rounded % 60 }) : t('cutoff.minutes', { minutes: rounded });
        text = t('cutoff.within', { time: SLOT, day: dayWord(day) });
      } else {
        text = t('cutoff.by', { time: fmt(locale, { hour: 'numeric', minute: '2-digit' }, Date.UTC(2026, 0, 1, Math.floor(cutoff / 60), cutoff % 60)), day: dayWord(day) });
      }
    } else if (day !== null) {
      text = t('cutoff.now', { day: dayWord(day) });
    }
  }
  const own = p.show_announcement === 'hide' ? null : site?.brand.announcement ?? null;
  const links = { own: own ? safeUrl(own.link_url ?? undefined) : undefined, main: safeUrl(p.link_href) };
  const message = (p.message ?? '').trim();
  if (!text && !own && !message) return null;
  // the time in its own span (tabular figures), wherever the sentence puts it
  const [head, tail] = time && text.includes(SLOT) ? text.split(SLOT) : [time ? `${text} ` : text, ''];
  const toneKey = p.tone ?? 'peony';
  const tone = TONES[toneKey] ?? TONES.peony;
  return (
    <div role="region" aria-label={t('cutoff.label') || undefined} style={{ background: tone.background, color: tone.color, ...sectionColours(p, 'accent') }}>
      <div className="uk-container uk-container--wide fl-bar">
        <p className="fl-bar-row" style={{ margin: 0 }}>
          {text ? (
            <span className="fl-bar-item fl-bar-main">
              <Icon name="truck" size={16} />
              <span>
                {head}
                {time ? <span className="fl-bar-time">{time}</span> : null}
                {tail}
              </span>
            </span>
          ) : null}
          {own ? (
            <span className="fl-bar-item fl-bar-extra">
              <span>{own.text}</span>
              {own.link_label && links.own ? <a href={links.own}>{own.link_label}</a> : null}
            </span>
          ) : null}
          {message || (p.link_label && links.main) ? (
            <span className="fl-bar-item fl-bar-extra">
              {message ? <span>{message}</span> : null}
              {p.link_label && links.main ? <a href={links.main}>{p.link_label}</a> : null}
            </span>
          ) : null}
        </p>
      </div>
    </div>
  );
}
