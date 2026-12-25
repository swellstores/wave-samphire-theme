import type { ReactElement } from 'react';
import { Icon, Image, pricesHiddenFor, ProductInfo, sectionColours } from 'ui-kit';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';

// The product page for a gift: the gallery beside a column of blocks the merchant orders, hides and adds to
// (2026-11-25; ui-kit ProductInfo: one product form for the price, options, purchase options, add-on ticks, quantity
// and button wherever they sit). By default as before: the trail, its tag badges, the name and rating, the price, every
// option with the delivery date as day pills (the Options and delivery day block), purchase options (the theme's
// setting chooses the first), add-on ticks from the cross-sells, the quantity box (with the Quantity box theme setting
// on), the button, the earliest
// delivery day from the theme's delivery rules, the merchant's promises, the up-sells, the description, a gift set's
// items (a Swell bundle), what's inside (the product's attributes) and its care notes with a link to the care guide;
// the merchant's notes are collapsible rows. The badges join the name in the heading (ProductInfo heading). The core
// blocks take the theme's type here (styles below). The retired
// fields are what blocks hold now; a template from before blocks is read with the default blocks. Only the page's own
// product has the page's h1 and the primary form.
export const schema = {
  label: 'Gift product',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'photo_shape', type: 'select', label: 'Main photo', options: ['rounded', 'arch'], default: 'rounded' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
    { id: 'addons', type: 'product_list', label: 'Add-on ticks in the buy box (the product\'s cross-sells)', max: 2, retired: true },
    { id: 'pairs', type: 'product_list', label: 'Make it extra special (the product\'s up-sells)', max: 4, retired: true },
    { id: 'date_option', type: 'text', label: 'Product option holding the delivery date (a text option)', retired: true },
    { id: 'date_days', type: 'select', label: 'Delivery days offered (7: pills; more: a list)', options: ['7', '14', '30'], retired: true },
    {
      id: 'badges', type: 'list', label: 'Badges from product tags', max: 4, retired: true,
      item: [
        { id: 'tag', type: 'text', label: 'Tag' },
        { id: 'label', type: 'text', label: 'Badge' },
        { id: 'tone', type: 'select', label: 'Color', options: ['leaf', 'buttercup', 'peony', 'stem'], default: 'peony' },
      ],
    },
    {
      id: 'points', type: 'list', label: 'Promises under the buy box (only what you offer)', max: 4, retired: true,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'gift', 'leaf', 'heart', 'clock', 'check'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
    },
    { id: 'care_names', type: 'text', label: 'Attributes shown as care notes (names, separated by commas)', retired: true },
    { id: 'care_href', type: 'url', label: 'Care guide link', retired: true },
    {
      id: 'details', type: 'list', label: 'Notes on every product (put product facts in its description or attributes)', max: 6, retired: true,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
    },
  ],
  blocks: {
    types: [
      'product_breadcrumbs', 'tag_badges', 'product_title', 'product_rating', 'product_price', 'gift_options', 'purchase_choice', 'add_ons', 'quantity_box', 'product_quantity',
      'add_to_cart',
      'delivery_estimate', 'gift_promises', 'upgrade_picks', 'product_description', 'gift_set_items', 'whats_inside', 'care_notes', 'collapsible_row', 'text', 'app_block',
    ],
    max: 30,
    default: [
      { type: 'product_breadcrumbs' },
      { type: 'tag_badges', props: { badges: [{ tag: 'same-day', label: 'Same-day', tone: 'leaf' }, { tag: 'bestseller', label: 'Bestseller', tone: 'buttercup' }, { tag: 'new', label: 'New', tone: 'peony' }] } },
      { type: 'product_title' }, { type: 'product_rating' }, { type: 'product_price' }, { type: 'gift_options', props: { date_option: 'Delivery date', date_days: '7' } },
      { type: 'purchase_choice' }, { type: 'add_ons', props: { products: { from: 'cross_sells', limit: 2 } } }, { type: 'quantity_box' }, { type: 'add_to_cart' }, { type: 'delivery_estimate' },
      { type: 'gift_promises', props: { points: [] } }, { type: 'upgrade_picks', props: { products: { from: 'up_sells', limit: 3 } } }, { type: 'product_description' },
      { type: 'gift_set_items' }, { type: 'whats_inside', props: { leave_out: 'Care, Care instructions, Vase life' } },
      { type: 'care_notes', props: { names: 'Care, Care instructions, Vase life', href: '/pages/care' } },
    ],
    required: ['add_to_cart'],
    migrate: [
      { block: 'tag_badges', props: { badges: 'badges' } },
      { block: 'gift_options', props: { date_option: 'date_option', date_days: 'date_days' } },
      { block: 'add_ons', props: { products: 'addons' } },
      { block: 'gift_promises', props: { points: 'points' } },
      { block: 'upgrade_picks', props: { products: 'pairs' } },
      { block: 'whats_inside', props: { leave_out: 'care_names' } },
      { block: 'care_notes', props: { names: 'care_names', href: 'care_href' } },
      { add: 'collapsible_row', items: 'details', props: { title: 'title', text: 'body' }, set: { open: 'closed' }, after: 'care_notes' },
    ],
  },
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
& .fl-thumb[aria-current="true"]::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 2px var(--uk-color-ink), inset 0 0 0 4px var(--uk-color-bg); }
& [data-block-type="product_title"] .uk-heading { margin: 0; font-size: var(--uk-heading-xl); }
& .fl-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 var(--uk-space-3); padding: 0; list-style: none; }
& .fl-badge { display: inline-flex; align-items: center; padding: 5px 11px; border-radius: var(--uk-radius-pill); font-size: 12px; font-weight: 700; line-height: 1.1; letter-spacing: .02em; }
& .fl-badge--leaf { background: var(--uk-color-success); color: var(--fl-on-badge); }
& .fl-badge--buttercup { background: color-mix(in srgb, var(--uk-color-highlight) 40%, var(--uk-color-bg)); color: var(--uk-color-ink); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--uk-color-highlight) 70%, var(--uk-color-bg)); }
& .fl-badge--peony { background: var(--uk-color-accent); color: var(--uk-color-on-accent); }
& .fl-badge--stem { background: var(--uk-color-heading); color: var(--uk-color-bg); }
& .uk-product-rating { gap: 8px; margin: 8px 0 0; }
& [data-block-type="product_rating"] .uk-stars { gap: 2px; color: var(--uk-color-highlight); }
& [data-block-type="product_rating"] .uk-stars svg[fill="none"] { display: none; }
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
  & [data-block-type="product_title"] .uk-heading { font-size: var(--uk-heading-lg); }
}
@media (prefers-reduced-motion: no-preference) {
  & .uk-choice > span, & .uk-addons .uk-check { transition: background-color .15s ease, box-shadow .15s ease, color .15s ease; }
}
`;

type Props = {
  blocks?: ReactElement[]; t: Translate; site?: SiteInfo; product?: ProductData | null; photo_shape?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export default function GiftProduct(p: Props) {
  const { t, site } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <section className="uk-if-blocks"><div className="uk-container uk-container--wide"><div className="uk-product-info">{p.blocks}</div></div></section>; // no product: the merchant’s text blocks alone
  const own = site?.page.kind === 'product' && item.url === site.page.path;
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  const pricesHidden = pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page });
  return (
    <section style={{ padding: 'var(--uk-space-6) 0 var(--uk-section-sm)', '--fl-on-badge': '#ffffff', ...sectionColours(p) }}>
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
          <ProductInfo product={item} primary={own} locale={site?.locale} pricesHidden={pricesHidden} blocks={p.blocks} heading={['tag_badges']} style={{ paddingTop: 4 }} />
        </div>
      </div>
    </section>
  );
}
