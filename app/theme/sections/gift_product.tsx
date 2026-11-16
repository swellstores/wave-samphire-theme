import type { ReactElement } from 'react';
import { Breadcrumbs, Icon, Image, ProductForm, RichText, SellList, sectionColours } from 'ui-kit';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';

// The product page for a gift: the gallery, then the name, its tag badges and rating, and the buy box. The buy box is
// ui-kit's ProductForm (price, every option, purchase options, add-on ticks from the cross-sells, the button), with one
// florist step: when the product has a text option named like `date_option` ("Delivery date"), the form offers the next
// delivery days as pills instead of a text box (a select for 14 or 30 days). Each pill's value is the full date
// ("Saturday, November 15, 2026"), which Swell keeps on the order line as that option's text; today is offered only up
// to a quarter of an hour before the cutoff (a cached page may be a few minutes old). Under the form, the earliest
// delivery day from the same rules, the merchant's promises, the up-sells, the description, what's inside (the
// product's attributes), a gift set's items (a Swell bundle), its care notes (attributes named in care_names) with a
// link to the care guide, and the
// merchant's notes as folds. The delivery rules (shared with the delivery bar and the delivery cards), the purchase
// option chosen first and the quantity box are the theme's own settings (site.theme_settings). Only the page's own
// product has the page's h1 and the primary form.
export const schema = {
  label: 'Gift product',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'addons', type: 'product_list', label: 'Add-on ticks in the buy box (the product\'s cross-sells)', max: 2, default: { from: 'cross_sells', limit: 2 } },
    { id: 'pairs', type: 'product_list', label: 'Make it extra special (the product\'s up-sells)', max: 4, default: { from: 'up_sells', limit: 3 } },
    { id: 'date_option', type: 'text', label: 'Product option holding the delivery date (a text option)', default: 'Delivery date' },
    { id: 'date_days', type: 'select', label: 'Delivery days offered (7: pills; more: a list)', options: ['7', '14', '30'], default: '7' },
    {
      id: 'badges', type: 'list', label: 'Badges from product tags', max: 4,
      item: [
        { id: 'tag', type: 'text', label: 'Tag' },
        { id: 'label', type: 'text', label: 'Badge' },
        { id: 'tone', type: 'select', label: 'Color', options: ['leaf', 'buttercup', 'peony', 'stem'], default: 'peony' },
      ],
      default: [{ tag: 'same-day', label: 'Same-day', tone: 'leaf' }, { tag: 'bestseller', label: 'Bestseller', tone: 'buttercup' }, { tag: 'new', label: 'New', tone: 'peony' }],
    },
    { id: 'photo_shape', type: 'select', label: 'Main photo', options: ['rounded', 'arch'], default: 'rounded' },
    {
      id: 'points', type: 'list', label: 'Promises under the buy box (only what you offer)', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'gift', 'leaf', 'heart', 'clock', 'check'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    { id: 'care_names', type: 'text', label: 'Attributes shown as care notes (names, separated by commas)', default: 'Care, Care instructions, Vase life' },
    { id: 'care_href', type: 'url', label: 'Care guide link', default: '/pages/care' },
    {
      id: 'details', type: 'list', label: 'Notes on every product (put product facts in its description or attributes)', max: 6,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
  blocks: { types: ['text'], max: 4 },
} as const;

export const styles = `
& .fl-pp { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(32px, 5vw, 80px); align-items: start; }
& .fl-gallery { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 24px); display: grid; gap: 12px; }
& .fl-main { position: relative; overflow: hidden; aspect-ratio: 4 / 5; border-radius: var(--uk-radius-image, var(--uk-radius-lg)); background: var(--uk-color-tile); }
& .fl-main--arch { border-radius: 999px 999px var(--uk-radius-lg) var(--uk-radius-lg); }
& .fl-main > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
& .fl-main-empty { position: absolute; inset: 0; display: grid; place-items: center; color: var(--uk-color-text-subtle); }
& .fl-thumbs { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 10px; margin: 0; padding: 0; list-style: none; }
& .fl-thumb { position: relative; display: block; overflow: hidden; aspect-ratio: 1; border-radius: var(--uk-radius-sm); background: var(--uk-color-tile); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .fl-thumb > img { width: 100%; height: 100%; object-fit: cover; }
& .fl-thumb[aria-current="true"] { box-shadow: 0 0 0 2px var(--uk-color-ink); }
& .fl-box { display: grid; gap: var(--uk-space-5); padding-top: 4px; }
& .fl-title { margin: 0; font-size: var(--uk-heading-xl); }
& .fl-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 var(--uk-space-3); padding: 0; list-style: none; }
& .fl-badge { display: inline-flex; align-items: center; padding: 5px 11px; border-radius: var(--uk-radius-pill); font-size: 12px; font-weight: 700; line-height: 1.1; letter-spacing: .02em; }
& .fl-badge--leaf { background: var(--uk-color-success); color: var(--uk-color-bg); }
& .fl-badge--buttercup { background: color-mix(in srgb, var(--uk-color-highlight) 40%, var(--uk-color-bg)); color: var(--uk-color-ink); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--uk-color-highlight) 70%, var(--uk-color-bg)); }
& .fl-badge--peony { background: var(--uk-color-accent); color: var(--uk-color-on-accent); }
& .fl-badge--stem { background: var(--uk-color-heading); color: var(--uk-color-bg); }
& .fl-rating { display: flex; align-items: center; gap: 8px; margin: 8px 0 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .fl-rating .uk-icon { color: var(--uk-color-highlight); }
& .uk-product-form { gap: var(--uk-space-5); }
& .uk-product-price { font-size: var(--uk-heading-sm); }
& .uk-choice > span { min-height: 44px; padding: 0 18px; font-weight: 500; }
& .uk-choice > input:checked + span { background: var(--uk-color-heading); border-color: var(--uk-color-heading); color: var(--uk-color-bg); }
& .uk-addons .uk-check { padding: 12px 14px; border-radius: var(--uk-radius-md); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); }
& .uk-addons .uk-check:has(input:checked) { box-shadow: inset 0 0 0 2px var(--uk-color-accent); background: var(--uk-color-accent-soft); }
& .fl-when { display: flex; align-items: flex-start; gap: 12px; margin: 0; padding: 14px 16px; border-radius: var(--uk-radius-md); background: color-mix(in srgb, var(--uk-color-success) 10%, var(--uk-color-bg)); font-size: var(--uk-text-sm); }
& .fl-when .uk-icon { flex: none; margin-top: 1px; color: var(--uk-color-success); }
& .fl-when strong { color: var(--uk-color-heading); }
& .fl-points { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .fl-points li { display: flex; align-items: center; gap: 10px; }
& .fl-points .uk-icon { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-sub { margin: 0 0 var(--uk-space-3); font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 500); font-size: var(--uk-text-lg); color: var(--uk-color-heading); }
& .fl-desc { font-size: var(--uk-text-md); color: var(--uk-color-text-muted); }
& .fl-inside { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: var(--uk-space-4); margin: 0; padding: var(--uk-space-4) 0; border-top: 1px solid var(--uk-color-line); border-bottom: 1px solid var(--uk-color-line); }
& .fl-inside dt { font-size: var(--uk-text-xs); text-transform: uppercase; letter-spacing: .08em; color: var(--uk-color-text-muted); }
& .fl-inside dd { margin: 4px 0 0; font-weight: 600; color: var(--uk-color-heading); }
& .fl-bundle { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); }
& .fl-bundle li { display: flex; align-items: baseline; gap: 10px; padding: 10px 14px; border-radius: var(--uk-radius-md); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .fl-bundle-qty { font-weight: 700; color: var(--uk-color-accent-text, var(--uk-color-accent)); font-variant-numeric: tabular-nums; }
& .fl-bundle a { color: var(--uk-color-ink); font-weight: 600; text-underline-offset: 3px; }
& .fl-care { padding: var(--uk-space-5); border-radius: var(--uk-radius-md); background: var(--uk-color-muted-bg); }
& .fl-care p { margin: 0 0 8px; font-size: var(--uk-text-sm); }
@media (max-width: 900px) {
  & .fl-pp { grid-template-columns: minmax(0, 1fr); }
  & .fl-gallery { position: static; }
  & .fl-thumbs { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 72px; overflow-x: auto; scrollbar-width: none; }
  & .fl-title { font-size: var(--uk-heading-lg); }
}
@media (prefers-reduced-motion: no-preference) {
  & .uk-choice > span, & .uk-addons .uk-check { transition: background-color .15s ease, box-shadow .15s ease, color .15s ease; }
}
`;

type Badge = { tag?: string; label?: string; tone?: string };
type Props = {
  blocks?: ReactElement[]; // core text blocks, under the buy box
  t: Translate; site?: SiteInfo; product?: ProductData | null; addons?: ProductList | null; pairs?: ProductList | null;
  date_option?: string; date_days?: string; badges?: Badge[]; photo_shape?: string; points?: { icon?: string; text?: string }[];
  care_names?: string; care_href?: string; details?: { title?: string; body?: string }[];
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

// ---- delivery rules (the same code in cutoff_bar, gift_product and delivery_info: sections can't share a module) ----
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

const TONES = ['leaf', 'buttercup', 'peony', 'stem'];
const POINT_ICONS = ['truck', 'gift', 'leaf', 'heart', 'clock', 'check'];

export default function GiftProduct(p: Props) {
  const { t, site } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <>{p.blocks}</>; // no product: the merchant's text blocks alone
  const locale = site?.locale;
  const own = site?.page.kind === 'product' && item.url === site.page.path;
  const count = Number(p.date_days) || 7;
  const plan = deliveryDays(site, count);
  const ts = site?.theme_settings ?? {};
  const word = (d: Day, pill: boolean) => (d.offset === 0 ? (pill ? t('gifting.pill_today') : t('cutoff.today'))
    : d.offset === 1 ? (pill ? t('gifting.pill_tomorrow') : t('cutoff.tomorrow'))
      : pill ? fmt(locale, { weekday: 'short', day: 'numeric', month: 'short' }, d.at) : t('cutoff.on_day', { day: fmt(locale, { weekday: 'long', day: 'numeric', month: 'long' }, d.at) }));
  const days = plan ? plan.days.map((d) => ({ value: fmt(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }, d.at), label: word(d, true) || fmt(locale, { weekday: 'short', day: 'numeric', month: 'short' }, d.at) })) : [];
  const product = withDates(item, p.date_option ?? 'Delivery date', days);
  const first = plan && plan.days.length ? plan.days[0] : null;
  const left = plan && first && first.offset === 0 ? plan.cutoff - plan.clock.minutes : 0;
  const rounded = Math.floor(left / 10) * 10;
  const leftText = left >= MARGIN && left <= 360 ? (rounded >= 60 ? t('cutoff.hours', { hours: Math.floor(rounded / 60), minutes: rounded % 60 }) : t('cutoff.minutes', { minutes: rounded })) : '';
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  const tags = (Array.isArray(item.tags) ? item.tags : []).map((x) => String(x).trim().toLowerCase());
  const badges = (Array.isArray(p.badges) ? p.badges : []).filter((b) => b && b.tag && b.label && tags.includes(b.tag.trim().toLowerCase())).slice(0, 3);
  const careNames = (p.care_names ?? 'Care, Care instructions, Vase life').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const attributes = (Array.isArray(item.attributes) ? item.attributes : []).filter((a) => a && Array.isArray(a.values) && a.values.length);
  const care = attributes.filter((a) => careNames.includes(a.name.trim().toLowerCase()));
  const inside = attributes.filter((a) => !careNames.includes(a.name.trim().toLowerCase()));
  const points = (Array.isArray(p.points) ? p.points : []).filter((x) => x && x.text);
  const details = (Array.isArray(p.details) ? p.details : []).filter((d) => d && (d.title || d.body));
  const rating = item.rating && item.rating.count > 0 && t('product.rating') ? item.rating : null;
  const links = { care: p.care_href ?? '/pages/care' };
  const labels = {
    add: t('product.add_to_cart'), sold_out: t('product.sold_out'), unavailable: t('product.unavailable'), preorder: t('product.preorder'), backorder: t('product.backorder'),
    was: t('product.was'), now: t('product.now'), quantity: ts.quantity_box === true ? t('common.quantity') : '', purchase: t('product.purchase_options'),
    one_time: t('product.one_time'), subscribe: t('product.subscribe'), trial: t('product.trial'), save: (percent: number) => t('product.save', { percent }),
    delivered: (every: string) => t('product.delivered', { every }), billed: (every: string) => t('product.billed', { every }),
    payments: (count: number) => t('product.payments', { count }), trial_then: (days: string, price: string) => t('product.trial_then', { days, price }),
    promise: t('product.promise'), addons: t('product.addons'), addon: (name: string, price: string) => t('product.addon', { name, price }),
  };
  return (
    <section style={{ padding: 'var(--uk-space-6) 0 var(--uk-section-sm)', ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide">
        <div className="fl-pp">
          <div className="fl-gallery">
            <div className={p.photo_shape === 'arch' ? 'fl-main fl-main--arch' : 'fl-main'}>
              {main ? <Image image={main} sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1200px) calc(52.25vw - 53px), 574px" priority variantImage /> : <span className="fl-main-empty"><Icon name="gift" size={72} /></span>}
            </div>
            {photos.length > 1 ? (
              <ul className="fl-thumbs">
                {photos.map((ph, i) => (
                  <li key={i}>
                    <a className="fl-thumb" href={ph.url} data-site-photo="" aria-current={ph.url === main?.url ? 'true' : undefined}>
                      <Image image={ph} alt={ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`} sizes="96px" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="fl-box">
            <div>
              <div style={{ marginBottom: 'var(--uk-space-3)' }}>
                <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, item.category, { name: item.name, url: item.url }]} label={t('navigation.breadcrumb')} />
              </div>
              {badges.length ? (
                <ul className="fl-tags">
                  {badges.map((b, i) => <li key={i} className={`fl-badge fl-badge--${TONES.includes(b.tone ?? '') ? b.tone : 'peony'}`}>{b.label}</li>)}
                </ul>
              ) : null}
              {own ? <h1 className="uk-heading fl-title">{item.name}</h1> : <h2 className="uk-heading fl-title">{item.name}</h2>}
              {rating ? (
                <p className="fl-rating">
                  <span aria-hidden="true" style={{ display: 'inline-flex', gap: 2 }}>
                    {Array.from({ length: Math.round(Math.min(5, Math.max(0, rating.average))) }, (_, i) => <Icon key={i} name="star" size={16} />)}
                  </span>
                  {t('product.rating', { average: String(Math.round(rating.average * 10) / 10), count: String(rating.count) })}
                </p>
              ) : null}
            </div>
            <ProductForm product={product} labels={labels} primary={own} locale={locale} purchaseDefault={ts.purchase_default === 'subscription' ? 'subscription' : 'standard'} addons={p.addons} />
            {p.blocks}
            {first && item.available ? (
              <p className="fl-when">
                <Icon name="truck" size={20} />
                <span>
                  <strong>{t('gifting.earliest', { day: word(first, false) })}</strong>
                  {leftText ? <span>{` · ${t('gifting.order_within', { time: leftText })}`}</span> : null}
                </span>
              </p>
            ) : null}
            {points.length ? (
              <ul className="fl-points">
                {points.map((pt, i) => <li key={i}><Icon name={(POINT_ICONS.includes(pt.icon ?? '') ? pt.icon : 'check') as 'check'} size={18} />{pt.text}</li>)}
              </ul>
            ) : null}
            {p.pairs?.items?.length ? (
              <div>
                {t('gifting.upgrade') ? <h2 className="fl-sub">{t('gifting.upgrade')}</h2> : null}
                <SellList list={p.pairs} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') }} />
              </div>
            ) : null}
            {item.description.length ? <div className="fl-desc"><RichText value={item.description} /></div> : null}
            {Array.isArray(item.bundle) && item.bundle.length && t('product.bundle') ? (
              <div>
                <h2 className="fl-sub">{t('product.bundle')}</h2>
                <ul className="fl-bundle">
                  {item.bundle.map((b, i) => (
                    <li key={i}>
                      <span className="fl-bundle-qty">{`${b.quantity} ×`}</span>
                      {b.url ? <a href={b.url}>{b.name}</a> : <span>{b.name}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {inside.length ? (
              <div>
                {t('gifting.inside') ? <h2 className="fl-sub">{t('gifting.inside')}</h2> : null}
                <dl className="fl-inside">
                  {inside.map((a) => (
                    <div key={a.id}>
                      <dt>{a.name}</dt>
                      <dd>{a.values.join(', ')}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            {care.length ? (
              <div className="fl-care">
                {t('gifting.care') ? <h2 className="fl-sub">{t('gifting.care')}</h2> : null}
                {care.map((a) => <p key={a.id}><strong>{`${a.name}: `}</strong>{a.values.join(', ')}</p>)}
                {links.care && t('gifting.more') ? <a className="uk-link" href={links.care}>{t('gifting.more')}</a> : null}
              </div>
            ) : null}
            {details.length ? (
              <div style={{ borderTop: '1px solid var(--uk-color-line)' }}>
                {details.map((d, i) => (
                  <details key={i} className="uk-disclosure">
                    <summary>
                      {d.title}
                      <Icon name="chevron" size={18} />
                    </summary>
                    <p style={{ whiteSpace: 'pre-line' }}>{d.body}</p>
                  </details>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
