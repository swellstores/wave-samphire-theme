import { sectionColours } from 'ui-kit';
import type { SiteInfo, Translate } from 'ui-kit';

// Shop by price: a row of pills, each a price band ("Under $50", "$50 to $100", "$100 and up") in the page's currency,
// linking to a category page (all products by default) with Swell's own price filter set, so the list is Swell's.
// Bands are whole amounts the merchant types; an empty bottom or top leaves that side open.
export const schema = {
  label: 'Shop by price',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'Shop by price' },
    { id: 'collection_href', type: 'url', label: 'Category page the bands filter', default: '/products' },
    {
      id: 'bands', type: 'list', label: 'Price bands', max: 5,
      item: [
        { id: 'min', type: 'text', label: 'From', help: 'Leave empty for no lower limit.' },
        { id: 'max', type: 'text', label: 'Up to', help: 'Leave empty for no upper limit.' },
      ],
      default: [{ min: '', max: '50' }, { min: '50', max: '100' }, { min: '100', max: '' }],
    },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'blush'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .fl-bands { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px 16px; }
& .fl-bands-title { margin: 0; margin-inline-end: 8px; font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 500); font-size: var(--uk-heading-sm); color: var(--uk-color-heading); }
& .fl-bands ul { display: flex; flex-wrap: wrap; gap: 10px; margin: 0; padding: 0; list-style: none; }
& .fl-band { display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; border-radius: var(--uk-radius-pill); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); color: var(--uk-color-ink); font-weight: 600; text-decoration: none; font-variant-numeric: tabular-nums; }
& .fl-band:hover { background: var(--uk-color-accent); box-shadow: none; color: var(--uk-color-on-accent); }
@media (max-width: 640px) {
  & .fl-bands { justify-content: flex-start; }
  & .fl-bands-title { flex-basis: 100%; }
}
@media (prefers-reduced-motion: no-preference) {
  & .fl-band { transition: background-color .2s ease, color .2s ease, box-shadow .2s ease; }
}
`;

type Band = { min?: string; max?: string };
type Props = {
  t: Translate; site?: SiteInfo;
  heading?: string; collection_href?: string; bands?: Band[]; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

const amountOf = (v: string | undefined) => {
  const n = Number(String(v ?? '').replace(/[^0-9.]/g, ''));
  return String(v ?? '').trim() !== '' && Number.isFinite(n) && n >= 0 ? n : null;
};

export default function PriceBands(p: Props) {
  const { t, site } = p;
  const currency = site?.currency || site?.store.currency || 'USD';
  // right to left, a mark after "50 US$" keeps the sign on its side of the letters (as in the storefront's own prices)
  const money = (n: number) => {
    try {
      return new Intl.NumberFormat(site?.locale || 'en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(n).replace(/([\u200f\u0660-\u0669].*[A-Z]\p{Sc})$/u, '$1\u200e');
    } catch {
      return String(n);
    }
  };
  const base = typeof p.collection_href === 'string' && p.collection_href.startsWith('/') ? p.collection_href.split(/[?#]/)[0] : '/products';
  const bands = (Array.isArray(p.bands) ? p.bands : []).flatMap((b) => {
    const min = amountOf(b?.min);
    const max = amountOf(b?.max);
    if (min === null && max === null) return [];
    if (min !== null && max !== null && max <= min) return [];
    const label = min === null ? t('prices.under', { max: money(max as number) }) : max === null ? t('prices.over', { min: money(min) }) : t('prices.between', { min: money(min), max: money(max) });
    const query = [min !== null ? `filter_price%5Bgte%5D=${min}` : '', max !== null ? `filter_price%5Blte%5D=${max}` : ''].filter(Boolean).join('&');
    return label ? [{ label, href: `${base}?${query}` }] : [];
  });
  if (!bands.length) return null;
  return (
    <section style={{ padding: 'var(--uk-space-7) 0', background: p.tone === 'blush' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide">
        <nav className="fl-bands" aria-label={p.heading || undefined}>
          {p.heading ? <h2 className="fl-bands-title">{p.heading}</h2> : null}
          <ul>
            {bands.map((b, i) => <li key={i}><a className="fl-band" href={b.href} rel="nofollow">{b.label}</a></li>)}
          </ul>
        </nav>
      </div>
    </section>
  );
}
