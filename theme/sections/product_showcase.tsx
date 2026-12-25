import { useId } from 'react';
import { ActiveFilters, FilterForm, Icon, Image, Pagination, Price, QuickAdd, quickAddable, SearchBox, sectionColours, SortSelect } from 'ui-kit';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';

// The store's products as a florist's cards: a portrait photo (the second photo on hover), badges from the product's
// own tags with the merchant's words (same-day, bestseller, new), Swell's sale and sold-out badges, the name in the
// heading face, the price, a reviews app's rating and, for a product with nothing to choose (a vase, chocolates), a
// one-click Add; a bouquet with sizes or a delivery date opens its page. An optional promo tile sits among them. The
// page's own list (a category's, all products', a search's: it has sort options) adds its count, sort, filters behind a
// Filter disclosure and its pages; on the search page, the search box and the result count. layout row: one row that
// swipes sideways (related products). The second photo, the Add button, the sale and sold-out badges and the rating are
// the theme's own settings (site.theme_settings), the same on every list; the tag badges stay each list's.
export const schema = {
  label: 'Product showcase',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/products' },
    { id: 'products', type: 'product_list', label: 'Store products', max: 48, filters: true, default: { from: 'all', sort: 'best_selling', limit: 8 } },
    { id: 'layout', type: 'select', label: 'Layout', options: ['grid', 'row'], default: 'grid' },
    { id: 'columns', type: 'select', label: 'Columns', help: 'The most columns shown.', options: ['4', '3', '2'], default: '4' },
    {
      id: 'badges', type: 'list', label: 'Badges from product tags', max: 4,
      item: [
        { id: 'tag', type: 'text', label: 'Tag' },
        { id: 'label', type: 'text', label: 'Badge' },
        { id: 'tone', type: 'select', label: 'Color', options: ['leaf', 'buttercup', 'peony', 'stem'], default: 'peony' },
      ],
      default: [{ tag: 'same-day', label: 'Same-day', tone: 'leaf' }, { tag: 'bestseller', label: 'Bestseller', tone: 'buttercup' }, { tag: 'new', label: 'New', tone: 'peony' }],
    },
    { id: 'filters', type: 'select', label: 'Filters', help: 'For the page\'s own list.', options: ['show', 'hide'], default: 'show' },
    { id: 'show_sort', type: 'select', label: 'Sort', help: 'For the page\'s own list.', options: ['show', 'hide'], default: 'show' },
    { id: 'show_count', type: 'select', label: 'Product count', help: 'For the page\'s own list.', options: ['show', 'hide'], default: 'show' },
    { id: 'search_box', type: 'select', label: 'Search box and result count', help: 'For the search page.', options: ['hide', 'show'], default: 'hide' },
    { id: 'promo_heading', type: 'text', label: 'Promo tile: heading', help: 'Leave empty for no promo tile.' },
    { id: 'promo_text', type: 'text', label: 'Promo tile: text' },
    { id: 'promo_image', type: 'image', label: 'Promo tile: photo' },
    { id: 'promo_link_label', type: 'text', label: 'Promo tile: link label' },
    { id: 'promo_href', type: 'url', label: 'Promo tile: link' },
    { id: 'promo_position', type: 'select', label: 'Promo tile: after product', options: ['3', '5', '7', '1'], default: '3' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'blush'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .fl-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: var(--uk-space-6); }
& .fl-head .uk-heading { margin: 0; }
& .fl-bar { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; padding-bottom: var(--uk-space-4); border-bottom: 1px solid var(--uk-color-line); }
& .fl-count { margin: 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .fl-grid { display: grid; grid-template-columns: repeat(var(--fl-cols, 4), minmax(0, 1fr)); gap: var(--uk-space-7) var(--uk-space-5); margin: 0; padding: 0; list-style: none; }
& .fl-grid--row { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: calc((100% - (var(--fl-cols, 4) - 1) * var(--uk-space-5)) / var(--fl-cols, 4)); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: thin; padding-bottom: 8px; }
& .fl-grid--row > li { scroll-snap-align: start; }
& .fl-card { position: relative; display: grid; gap: 10px; align-content: start; height: 100%; }
& .fl-photo { position: relative; display: block; overflow: hidden; aspect-ratio: 4 / 5; border-radius: var(--uk-radius-image, var(--uk-radius-md)); background: var(--uk-color-tile); }
& .fl-photo > img, & .fl-photo .fl-alt > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
& .fl-photo .fl-alt { position: absolute; inset: 0; opacity: 0; }
& .fl-card:hover .fl-alt, & .fl-card:focus-within .fl-alt { opacity: 1; }
& .fl-empty-photo { position: absolute; inset: 0; display: grid; place-items: center; color: var(--uk-color-text-subtle); }
& .fl-badges { position: absolute; top: 12px; inset-inline-start: 12px; z-index: 1; display: flex; flex-wrap: wrap; gap: 6px; max-width: calc(100% - 24px); }
& .fl-badge { display: inline-flex; align-items: center; padding: 5px 10px; border-radius: var(--uk-radius-pill); font-size: 12px; font-weight: 700; line-height: 1.1; letter-spacing: .02em; }
& .fl-badge--leaf { background: var(--uk-color-success); color: var(--fl-on-badge); }
& .fl-badge--buttercup { background: color-mix(in srgb, var(--uk-color-highlight) 40%, var(--uk-color-bg)); color: var(--uk-color-ink); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--uk-color-highlight) 70%, var(--uk-color-bg)); }
& .fl-badge--peony { background: var(--uk-color-accent); color: var(--uk-color-on-accent); }
& .fl-badge--stem { background: var(--uk-color-heading); color: var(--uk-color-bg); }
& .fl-badge--sale { background: var(--uk-color-sale); color: var(--uk-color-on-sale, var(--fl-on-badge)); }
& .fl-badge--sold { background: var(--uk-color-surface); color: var(--uk-color-ink); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); }
& .fl-name { margin: 4px 0 0; font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 500); font-size: clamp(17px, 1.35vw, 20px); line-height: 1.25; overflow-wrap: anywhere; }
& .fl-name a { color: var(--uk-color-heading); text-decoration: none; }
& .fl-name a::after { content: ""; position: absolute; inset: 0; z-index: 0; }
& .fl-name a:focus-visible { outline: none; }
& .fl-card:has(.fl-name a:focus-visible) .fl-photo { outline: 2px solid var(--uk-color-ink); outline-offset: 3px; }
& .fl-card:hover .fl-name a { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-price { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; margin: 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .fl-price .uk-price { font-weight: 600; color: var(--uk-color-ink); }
& .fl-rating { display: flex; align-items: center; gap: 4px; margin: 0; font-size: var(--uk-text-xs); color: var(--uk-color-text-muted); font-variant-numeric: tabular-nums; }
& .fl-rating .uk-icon { color: var(--uk-color-highlight); }
& .fl-buy { position: relative; z-index: 1; margin-top: 2px; }
& .fl-buy .uk-button { min-height: 40px; padding: 0 18px; }
& .fl-promo { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); align-content: end; gap: 10px; height: 100%; min-height: 320px; padding: var(--uk-space-5); overflow: hidden; border-radius: var(--uk-radius-image, var(--uk-radius-md)); background: var(--uk-color-accent-strong); color: var(--uk-color-on-accent); text-decoration: none; }
& .fl-promo > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
& .fl-promo-words { overflow-wrap: anywhere; position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
& .fl-promo:has(> img) .fl-promo-words { padding: var(--uk-space-4); border-radius: var(--uk-radius-md); background: var(--uk-color-bg); color: var(--uk-color-ink); }
& .fl-promo-title { margin: 0; font-family: var(--uk-font-heading); font-size: var(--uk-heading-sm); line-height: 1.15; }
& .fl-promo-link { font-weight: 700; font-size: var(--uk-text-sm); text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 900px) {
  & .fl-grid { --fl-cols: 2 !important; gap: var(--uk-space-6) var(--uk-space-3); }
  & .fl-grid--row { grid-auto-columns: 44%; }
}
@media (max-width: 560px) {
  & .fl-promo { padding: var(--uk-space-2); }
  & .fl-promo:has(> img) .fl-promo-words { padding: var(--uk-space-3); }
}
@media (prefers-reduced-motion: no-preference) {
  & .fl-photo > img { transition: transform .8s cubic-bezier(.2, .7, .2, 1); }
  & .fl-card:hover .fl-photo > img { transform: scale(1.04); }
  & .fl-photo .fl-alt { transition: opacity .4s ease; }
  & .fl-name a { transition: color .2s ease; }
}
@media (hover:none){& .fl-photo .fl-alt{display:none}}
`;

type Badge = { tag?: string; label?: string; tone?: string };
type Props = {
  t: Translate; site?: SiteInfo;
  eyebrow?: string; heading?: string; link_label?: string; link_href?: string; products?: ProductList | null; layout?: string; columns?: string;
  badges?: Badge[]; filters?: string; show_sort?: string; show_count?: string;
  search_box?: string; promo_heading?: string; promo_text?: string; promo_image?: { url: string; alt?: string } | null; promo_link_label?: string; promo_href?: string;
  promo_position?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};
type Look = { badges: Badge[]; sale: boolean; swap: boolean; quick: boolean; rating: boolean; level: 2 | 3 };
const TONES = ['leaf', 'buttercup', 'peony', 'stem'];

// The product's own tags that have a badge (at most two), then sold out or the sale.
function badgesOf(p: ProductData, t: Translate, look: Look) {
  const tags = (Array.isArray(p.tags) ? p.tags : []).map((x) => String(x).trim().toLowerCase());
  const out = look.badges
    .filter((b) => b.tag && b.label && tags.includes(b.tag.trim().toLowerCase()))
    .slice(0, 2)
    .map((b) => ({ text: b.label as string, tone: TONES.includes(b.tone ?? '') ? (b.tone as string) : 'peony' }));
  const sold = !!p.price && !p.available;
  if (look.sale && sold && t('product.sold_out')) out.push({ text: t('product.sold_out'), tone: 'sold' });
  else if (look.sale && p.compare_at && t('product.sale')) out.push({ text: t('product.sale'), tone: 'sale' });
  return out;
}

function Rating({ p, t }: { p: ProductData; t: Translate }) {
  const r = p.rating;
  if (!r || typeof r.average !== 'number' || typeof r.count !== 'number' || r.count < 1) return null;
  const average = Math.round(r.average * 10) / 10;
  return (
    <p className="fl-rating">
      <Icon name="star" size={14} />
      <span aria-hidden="true">{`${average.toFixed(1)} (${r.count})`}</span>
      {t('product.rating') ? <span className="uk-visually-hidden">{t('product.rating', { average, count: r.count })}</span> : null}
    </p>
  );
}

function Card({ p, t, look, priority, sizes }: { p: ProductData; t: Translate; look: Look; priority: boolean; sizes: string }) {
  const second = look.swap && p.image ? (Array.isArray(p.images) ? p.images : []).find((i) => i && i.url && i.url !== p.image!.url) : undefined;
  const badges = badgesOf(p, t, look);
  const sold = !!p.price && !p.available;
  const link = <a href={p.url}>{p.name}</a>;
  return (
    <article className="fl-card">
      <span className="fl-photo">
        {p.image ? <Image image={p.image} alt="" sizes={sizes} priority={priority} /> : <span className="fl-empty-photo"><Icon name="gift" size={40} /></span>}
        {second ? <span className="fl-alt"><Image image={second} alt="" sizes={sizes} /></span> : null}
        {badges.length ? <span className="fl-badges">{badges.map((b, i) => <span key={i} className={`fl-badge fl-badge--${b.tone}`}>{b.text}</span>)}</span> : null}
      </span>
      {look.level === 2 ? <h2 className="fl-name">{link}</h2> : <h3 className="fl-name">{link}</h3>}
      <p className="fl-price">
        <Price price={p.price} compare={p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} />
        {sold && !look.sale && t('product.sold_out') ? <span>{t('product.sold_out')}</span> : null}
      </p>
      {look.rating ? <Rating p={p} t={t} /> : null}
      {look.quick && quickAddable(p) ? (
        <div className="fl-buy"><QuickAdd product={p} labels={{ add: t('product.quick_add'), choose: '' }} /></div>
      ) : null}
    </article>
  );
}

export default function ProductShowcase(p: Props) {
  const { t, site } = p;
  const anchor = useId();
  const list = p.products && typeof p.products === 'object' ? p.products : null;
  const items = Array.isArray(list?.items) ? list.items.filter((x) => x && typeof x.id === 'string') : [];
  const main = !!list && Array.isArray(list.sort_options) && list.sort_options.length > 0;
  const chosen = main && Array.isArray(list.active_filters) ? list.active_filters.length : 0;
  const searching = p.search_box === 'show' && site?.page.kind === 'search';
  const query = searching && typeof list?.query === 'string' ? list.query : '';
  const none = !items.length && !chosen;
  if (none && !searching && (!main || !t('collection.empty'))) return null;
  const row = p.layout === 'row' && !main;
  const cols = Math.min(Number(p.columns) || 4, 4);
  // the theme's settings (every one, defaults filled in); a value of the wrong kind, or none, is the default
  const ts = site?.theme_settings ?? {};
  const look: Look = {
    badges: Array.isArray(p.badges) ? p.badges : [], sale: ts.card_badges !== false, swap: ts.card_photo_hover !== false, quick: ts.quick_add !== false,
    rating: ts.card_rating !== false, level: p.heading && !searching ? 3 : 2,
  };
  // a card's width: two columns up to 900 px (a row: 44% of the container), else cols columns of the wide container
  const at = (n: number) => Math.round(n * 100) / 100;
  const sizes = `(max-width: 900px) ${row ? 'calc(44vw - 21px)' : 'calc(50vw - 30px)'}, (max-width: 1200px) calc(${at(100 / cols)}vw - ${at((96 + (cols - 1) * 24) / cols)}px), ${at((1104 - (cols - 1) * 24) / cols)}px`;
  const promoAt = p.promo_heading ? Math.min(Number(p.promo_position) || 3, items.length) : -1;
  const links = { more: p.link_href, promo: p.promo_href };
  const promo = p.promo_heading ? (
    <li key="promo">
      <a className="fl-promo" href={links.promo}>
        {p.promo_image && p.promo_image.url ? <Image image={{ ...p.promo_image, alt: '' }} alt="" sizes={sizes} /> : null}
        <span className="fl-promo-words">
          <span className="fl-promo-title">{p.promo_heading}</span>
          {p.promo_text ? <span style={{ fontSize: 'var(--uk-text-sm)' }}>{p.promo_text}</span> : null}
          {p.promo_link_label ? <span className="fl-promo-link">{p.promo_link_label}</span> : null}
        </span>
      </a>
    </li>
  ) : null;
  const cards = items.map((x, i) => <li key={x.id}><Card p={x} t={t} look={look} priority={main && i < cols} sizes={sizes} /></li>);
  if (promo && promoAt >= 0) cards.splice(promoAt, 0, promo);
  const filters = main && !none && p.filters !== 'hide' && (list.filters.length > 0 || chosen > 0);
  const countText = main && p.show_count !== 'hide' ? (searching && query ? t('search.results', { count: list.total, query }) : t('collection.count', { count: list.total })) : '';
  const head = p.eyebrow || p.heading || p.link_label;
  return (
    <section id={main ? anchor : undefined} style={{ padding: `${head || searching ? 'var(--uk-section-sm)' : 'var(--uk-space-6)'} 0 var(--uk-section-sm)`, background: p.tone === 'blush' ? 'var(--uk-color-muted-bg)' : undefined, '--fl-on-badge': '#ffffff', ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide">
        {searching ? (
          <div style={{ maxWidth: 720, marginBottom: 'var(--uk-space-6)' }}>
            {p.heading ? <h1 className="uk-heading uk-heading--lg">{p.heading}</h1> : site?.page.title ? <h1 className="uk-visually-hidden">{site.page.title}</h1> : null}
            <SearchBox query={query} labels={{ field: t('search.field'), button: t('search.search') }} />
          </div>
        ) : head ? (
          <div className="fl-head">
            <div>
              {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
              {p.heading ? <h2 className="uk-heading">{p.heading}</h2> : null}
            </div>
            {p.link_label && links.more ? <a className="uk-link" href={links.more}>{p.link_label}</a> : null}
          </div>
        ) : null}
        {none ? (
          <p style={{ margin: 0, color: 'var(--uk-color-text-muted)' }}>{searching ? (query ? t('search.empty') : '') : t('collection.empty')}</p>
        ) : null}
        {main && !none ? (
          <div className="fl-bar">
            {countText ? <p className="fl-count">{countText}</p> : <span />}
            {p.show_sort !== 'hide' ? (
              <SortSelect
                list={list}
                anchor={anchor}
                labels={{
                  label: t('sort.label'), apply: t('common.apply'), featured: searching ? t('search.sort_best_match') : t('sort.featured'), best_selling: t('sort.best_selling'),
                  newest: t('sort.newest'), price_asc: t('sort.price_low'), price_desc: t('sort.price_high'), name: t('sort.name'),
                }}
              />
            ) : null}
          </div>
        ) : null}
        {filters ? (
          // closed even while filters are chosen, so a filtered page opens at its flowers; the chosen filters' removal
          // links under it
          <>
            <details className="uk-disclosure">
              <summary>
                {chosen ? `${t('filter.button')} (${chosen})` : t('filter.button')}
                <Icon name="chevron" size={18} />
              </summary>
              <FilterForm list={list} labels={{ apply: t('common.apply'), min: t('filter.min'), max: t('filter.max'), count: t('filter.count_word'), remove: t('filter.remove') }} anchor={anchor} active={false} />
            </details>
            <ActiveFilters list={list} labels={{ remove: t('filter.remove') }} anchor={anchor} />
          </>
        ) : null}
        {cards.length ? (
          <ul className={row ? 'fl-grid fl-grid--row' : 'fl-grid'} style={{ marginTop: main ? 'var(--uk-space-6)' : undefined, '--fl-cols': String(cols) } as Record<string, string>}>
            {cards}
          </ul>
        ) : !none && t('filter.empty') ? (
          <p style={{ margin: 'var(--uk-space-7) 0 0', color: 'var(--uk-color-text-muted)' }}>{t('filter.empty')}</p>
        ) : null}
        {main && list.pages > 1 && (list.prev_url || list.next_url) ? (
          <div style={{ marginTop: 'var(--uk-space-7)' }}>
            <Pagination list={list} prev={t('pagination.previous')} next={t('pagination.next')} label={t('pagination.label')} page={t('pagination.page')} of={t('pagination.of')} anchor={anchor} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
