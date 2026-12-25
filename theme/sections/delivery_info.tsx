import { Icon, sectionColours, telHref } from 'ui-kit';
import type { SiteInfo, Translate } from 'ui-kit';

// Delivery and pickup. A delivery card: the cutoff rule ("Same-day delivery when you order by 2:00 PM"), the delivery
// days ("Deliveries Monday to Saturday") from the theme's delivery rules (its own settings, as the delivery bar's), and the merchant's
// own words about areas and fees. Then each shop the merchant lists: its address (with a map link), opening hours,
// phone and a note. Swell holds pickup locations and delivery zones, but they don't reach storefronts yet (requested
// from Core); until then the shops are written here, as the core contact section's address and hours are. compact: a
// band for the home page. Nothing with no rule, words or shop.
export const schema = {
  label: 'Delivery and pickup',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Delivery & pickup' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    { id: 'delivery_title', type: 'text', label: 'Delivery card title', default: 'Local delivery' },
    { id: 'delivery_text', type: 'textarea', label: 'Where you deliver and what it costs', help: 'Write it in your own words.' },
    { id: 'shops_title', type: 'text', label: 'Pickup card title', default: 'Pick up in store' },
    {
      id: 'shops', type: 'list', label: 'Shops', help: 'For pickup.', max: 4,
      item: [
        { id: 'name', type: 'text', label: 'Name' },
        { id: 'address', type: 'textarea', label: 'Address', help: 'Put each line of the address on its own line.' },
        { id: 'hours', type: 'textarea', label: 'Opening hours', help: 'Put each line of hours on its own line.' },
        { id: 'phone', type: 'text', label: 'Phone' },
        { id: 'note', type: 'text', label: 'Note', help: 'For example, ready in 2 hours.' },
      ],
      default: [],
    },
    { id: 'map_links', type: 'select', label: 'Map links', options: ['show', 'hide'], default: 'show' },
    { id: 'link_label', type: 'text', label: 'Link label', help: 'For the compact layout.' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/pages/delivery' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['full', 'compact'], default: 'full' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'blush', 'leaf'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& :is(h1, h2, h3, p) { overflow-wrap: anywhere; }
& .fl-di-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: var(--uk-space-6); }
& .fl-di-head .uk-heading { margin: 0; }
& .fl-di-intro { margin: var(--uk-space-3) 0 0; max-width: 40em; color: var(--uk-color-text-muted); font-size: var(--uk-text-lg); }
& .fl-di-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--uk-space-4); margin: 0; padding: 0; list-style: none; }
& .fl-di-card { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-3); align-content: start; padding: var(--uk-space-6); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .fl-di-icon { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--uk-color-accent-soft); color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-di-icon--leaf { background: color-mix(in srgb, var(--uk-color-success) 18%, var(--uk-color-bg)); color: var(--uk-color-success); }
& .fl-di-title { margin: 4px 0 0; font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 500); font-size: var(--uk-heading-sm); line-height: 1.2; color: var(--uk-color-heading); }
& .fl-di-rules { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); font-weight: 600; color: var(--uk-color-ink); }
& .fl-di-rules li { display: flex; align-items: center; gap: 8px; }
& .fl-di-rules .uk-icon { color: var(--uk-color-success); }
& .fl-di-text { margin: 0; font-size: var(--uk-text-sm); line-height: 1.6; color: var(--uk-color-text-muted); white-space: pre-line; }
& .fl-di-lines { margin: 0; font-size: var(--uk-text-sm); line-height: 1.6; color: var(--uk-color-text-muted); }
& .fl-di-lines span { display: block; }
& .fl-di-label { display: block; margin-bottom: 2px; font-size: var(--uk-text-xs); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--uk-color-text-subtle); }
& .fl-di-links { display: flex; flex-wrap: wrap; gap: 8px 18px; font-size: var(--uk-text-sm); font-weight: 600; }
& .fl-di-links a { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-di--compact .fl-di-card { padding: var(--uk-space-5); }
& .fl-di--compact .fl-di-wrap { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(24px, 5vw, 72px); align-items: center; }
& .fl-di--compact .fl-di-head { flex-direction: column; align-items: flex-start; margin: 0; }
& .fl-di--compact .fl-di-wrap:not(:has(> .fl-di-head)) { grid-template-columns: minmax(0, 1fr); }
& .fl-di-grid:has(> li:only-child) { grid-template-columns: minmax(0, 720px); }
& .fl-di--compact .fl-di-grid:has(> li:only-child) { grid-template-columns: minmax(0, 1fr); }
& .fl-di--compact .fl-di-grid > li:only-child { grid-template-columns: auto minmax(0, 1fr); column-gap: var(--uk-space-4); }
& .fl-di--compact .fl-di-grid > li:only-child > :not(.fl-di-icon) { grid-column: 2; }
& .fl-di--compact .fl-di-grid > li:only-child > .fl-di-icon { grid-row: span 3; }
@media (max-width: 900px) {
  & .fl-di--compact .fl-di-wrap { grid-template-columns: minmax(0, 1fr); }
}
`;

type Shop = { name?: string; address?: string; hours?: string; phone?: string; note?: string };
type Props = {
  t: Translate; site?: SiteInfo;
  eyebrow?: string; heading?: string; intro?: string; delivery_title?: string; delivery_text?: string;
  shops_title?: string; shops?: Shop[]; map_links?: string; link_label?: string; link_href?: string; layout?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

// ---- delivery rules: the parts this section needs (the rest of the shared code is in cutoff_bar and the gift_options block) ----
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
const CLOSED: Record<string, number[]> = { none: [], sun: [0], sat_sun: [0, 6], sun_mon: [0, 1], mon: [1] };
function minutesOf(v: string | undefined): number | null {
  const m = /^\s*(\d{1,2})(?:[:.h](\d{2}))?\s*$/.exec(v ?? '');
  if (!m) return null;
  const h = Number(m[1]);
  const min = m[2] ? Number(m[2]) : 0;
  return h < 24 && min < 60 ? h * 60 + min : null;
}
function fmt(locale: string | undefined, o: Intl.DateTimeFormatOptions, at: number) {
  try {
    return new Intl.DateTimeFormat(locale || 'en-US', { ...o, timeZone: 'UTC' }).format(new Date(at));
  } catch {
    return new Intl.DateTimeFormat('en-US', { ...o, timeZone: 'UTC' }).format(new Date(at));
  }
}
// ---- end of the delivery rules ----

const lines = (v: string | undefined) => String(v ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
// A weekday's name: 2026-11-15 was a Sunday (0), so day n is 15 + n.
const weekday = (locale: string | undefined, n: number) => fmt(locale, { weekday: 'long' }, Date.UTC(2026, 10, 15 + n));
const TONES: Record<string, string> = { page: '', blush: 'var(--uk-color-muted-bg)', leaf: 'color-mix(in srgb, var(--uk-color-success) 11%, var(--uk-color-bg))' };

export default function DeliveryInfo(p: Props) {
  const { t, site } = p;
  const locale = site?.locale;
  const theme = rulesOf(site);
  const cutoff = minutesOf(theme.cutoff);
  const rules: string[] = [];
  if (cutoff !== null) {
    const time = fmt(locale, { hour: 'numeric', minute: '2-digit' }, Date.UTC(2026, 0, 1, Math.floor(cutoff / 60), cutoff % 60));
    rules.push(theme.next ? t('shops.next_day', { time }) : t('shops.same_day', { time }));
    const closed = CLOSED[theme.closed] ?? [];
    // the open days in a row from the day after the last closed one (Monday to Saturday when Sunday is closed)
    if (!closed.length) rules.push(t('shops.days_all'));
    else {
      const open = [0, 1, 2, 3, 4, 5, 6].filter((d) => !closed.includes(d));
      const start = open.find((d) => closed.includes((d + 6) % 7)) ?? open[0];
      const end = open.slice().reverse().find((d) => closed.includes((d + 1) % 7)) ?? open.slice(-1)[0];
      if (start !== undefined && end !== undefined) rules.push(t('shops.days_range', { from: weekday(locale, start), to: weekday(locale, end) }));
    }
  }
  const shops = (Array.isArray(p.shops) ? p.shops : []).filter((s) => s && (s.name || s.address));
  const words = (p.delivery_text ?? '').trim();
  if (!rules.filter(Boolean).length && !words && !shops.length) return null;
  const compact = p.layout === 'compact';
  const toneKey = p.tone ?? 'page';
  const links = { more: p.link_href };
  return (
    <section className={compact ? 'fl-di--compact' : undefined} style={{ padding: compact ? 'var(--uk-section-sm) 0' : 'var(--uk-section-md) 0', background: TONES[toneKey] || undefined, ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide fl-di-wrap">
        {p.eyebrow || p.heading || p.intro || (compact && p.link_label) ? (
          <div className="fl-di-head">
            <div>
              {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
              {p.heading ? <h2 className="uk-heading">{p.heading}</h2> : null}
              {p.intro ? <p className="fl-di-intro">{p.intro}</p> : null}
            </div>
            {compact && p.link_label && links.more ? <a className="uk-link" href={links.more}>{p.link_label}</a> : null}
          </div>
        ) : null}
        <ul className="fl-di-grid">
          {rules.filter(Boolean).length || words ? (
            <li className="fl-di-card">
              <span className="fl-di-icon fl-di-icon--leaf"><Icon name="truck" size={22} /></span>
              {p.delivery_title ? <h3 className="fl-di-title">{p.delivery_title}</h3> : null}
              {rules.filter(Boolean).length ? (
                <ul className="fl-di-rules">
                  {rules.filter(Boolean).map((r, i) => <li key={i}><Icon name={i ? 'clock' : 'check'} size={16} />{r}</li>)}
                </ul>
              ) : null}
              {words ? <p className="fl-di-text">{words}</p> : null}
            </li>
          ) : null}
          {shops.map((s, i) => {
            const address = lines(s.address);
            const hours = lines(s.hours);
            const to = { tel: telHref(s.phone) };
            const map = address.length && p.map_links !== 'hide' ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(', '))}` : '';
            return (
              <li key={i} className="fl-di-card">
                <span className="fl-di-icon"><Icon name="pin" size={22} /></span>
                <h3 className="fl-di-title">{s.name || p.shops_title}</h3>
                {s.name && p.shops_title ? <p className="fl-di-lines" style={{ fontWeight: 600, color: 'var(--uk-color-ink)' }}>{p.shops_title}</p> : null}
                {address.length ? <p className="fl-di-lines"><span className="fl-di-label">{t('contact.address')}</span>{address.map((l, j) => <span key={j}><bdi>{l}</bdi></span>)}</p> : null}
                {hours.length ? <p className="fl-di-lines"><span className="fl-di-label">{t('contact.hours')}</span>{hours.map((l, j) => <span key={j}><bdi>{l}</bdi></span>)}</p> : null}
                {s.note ? <p className="fl-di-text">{s.note}</p> : null}
                {map || to.tel ? (
                  <p className="fl-di-links" style={{ margin: 0 }}>
                    {map ? <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(', '))}`} target="_blank" rel="noopener" aria-label={t('shops.directions_named', { name: s.name || address[0] }) || undefined}>{t('shops.directions')}</a> : null}
                    {to.tel ? <a href={to.tel}><span className="uk-visually-hidden">{`${t('shops.phone')} `}</span><bdi>{s.phone}</bdi></a> : null}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
