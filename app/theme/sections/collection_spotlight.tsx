import { Image, Price, sectionColours, Stars } from 'ui-kit';
import type { CollectionData, ImageData, ProductList, SiteInfo, Translate } from 'ui-kit';

// A seasonal collection in the spotlight: one big photo (the section's, else the category's, else an original flower
// in the store's colors), the merchant's words and a few of its products as small cards (a reviews app's stars under
// the price, with the Star rating card setting on). With a category picked, its
// name is the heading when the section has none, and the link goes to it.
export const schema = {
  label: 'Collection spotlight',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'In season' },
    { id: 'heading', type: 'text', label: 'Heading (empty: the category\'s name)', default: 'Seasonal favorites' },
    { id: 'text', type: 'textarea', label: 'Text' },
    { id: 'collection', type: 'collection', label: 'Category (its link, name and photo)' },
    { id: 'products', type: 'product_list', label: 'Products', max: 4, default: { from: 'all', sort: 'newest', limit: 3 } },
    { id: 'image', type: 'image', label: 'Photo (empty: the category\'s)' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'Shop the collection' },
    { id: 'link_href', type: 'url', label: 'Link (empty: the category)', default: '/products' },
    { id: 'image_side', type: 'select', label: 'Photo side', options: ['left', 'right'], default: 'left' },
    { id: 'tone', type: 'select', label: 'Background', options: ['blush', 'page', 'leaf'], default: 'leaf' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .fl-spot { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 88px); align-items: center; }
& .fl-spot--right .fl-spot-photo { order: 2; }
& .fl-spot-photo { position: relative; overflow: hidden; aspect-ratio: 4 / 5; border-radius: var(--uk-radius-lg) 999px var(--uk-radius-lg) var(--uk-radius-lg); background: var(--uk-color-tile); }
& .fl-spot--right .fl-spot-photo { border-radius: 999px var(--uk-radius-lg) var(--uk-radius-lg) var(--uk-radius-lg); }
& .fl-spot-photo > img, & .fl-spot-photo > svg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
& .fl-spot-words { display: grid; gap: var(--uk-space-4); justify-items: start; }
& .fl-spot-words .uk-heading { margin: 0; }
& .fl-spot-text { margin: 0; max-width: 34em; font-size: var(--uk-text-lg); line-height: 1.55; color: var(--uk-color-text-muted); }
& .fl-minis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--uk-space-4); width: 100%; margin: var(--uk-space-4) 0 0; padding: 0; list-style: none; }
& .fl-mini { display: grid; gap: 8px; color: inherit; text-decoration: none; }
& .fl-mini-photo { position: relative; overflow: hidden; aspect-ratio: 4 / 5; border-radius: var(--uk-radius-md); background: var(--uk-color-tile); }
& .fl-mini-photo > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
& .fl-mini-name { font-family: var(--uk-font-heading); font-size: var(--uk-text-md); line-height: 1.25; color: var(--uk-color-heading); }
& .fl-mini .uk-price { font-size: var(--uk-text-sm); }
& .fl-mini-rating { display: flex; align-items: center; gap: 4px; font-size: var(--uk-text-xs); color: var(--uk-color-text-muted); font-variant-numeric: tabular-nums; }
& .fl-mini:hover .fl-mini-name { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-mini:focus-visible { outline: none; }
& .fl-mini:focus-visible .fl-mini-photo { outline: 2px solid var(--uk-color-ink); outline-offset: 3px; }
& .fl-art-stem { fill: none; stroke: var(--uk-color-success); stroke-width: 3; stroke-linecap: round; }
& .fl-art-leaf { fill: var(--uk-color-success); }
& .fl-art-sun { fill: var(--uk-color-highlight); }
& .fl-art-petal { fill: var(--uk-color-accent); }
& .fl-art-white { fill: var(--uk-color-surface); stroke: var(--uk-color-line-strong); stroke-width: 1; }
& .fl-art-o40 { opacity: .4; }
& .fl-art-o70 { opacity: .7; }
@media (max-width: 900px) {
  & .fl-spot { grid-template-columns: minmax(0, 1fr); }
  & .fl-spot--right .fl-spot-photo { order: 0; }
  & .fl-spot-photo { aspect-ratio: 1; max-height: 70vh; }
  & .fl-minis { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 44%; overflow-x: auto; scrollbar-width: none; }
}
@media (prefers-reduced-motion: no-preference) {
  & .fl-mini-photo > img { transition: transform .7s cubic-bezier(.2, .7, .2, 1); }
  & .fl-mini:hover .fl-mini-photo > img { transform: scale(1.05); }
}
`;

type Props = {
  t: Translate; site?: SiteInfo;
  eyebrow?: string; heading?: string; text?: string; collection?: CollectionData | null; products?: ProductList | null; image?: ImageData | null;
  link_label?: string; link_href?: string; image_side?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

// An original stem of blooms in the store's colors, for a spotlight without a photo.
function Stems() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path className="fl-art-stem" d="M200 500 C 196 420, 150 330, 132 240" />
      <path className="fl-art-stem" d="M200 500 C 210 400, 250 320, 276 214" />
      <path className="fl-art-stem" d="M200 500 C 200 380, 202 260, 204 150" />
      <path className="fl-art-leaf" d="M160 380 C 126 380, 104 360, 96 332 C 128 330, 152 348, 160 380 Z" />
      <path className="fl-art-leaf fl-art-o70" d="M232 360 C 266 360, 290 340, 298 312 C 266 310, 240 328, 232 360 Z" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <ellipse key={i} className="fl-art-white" cx="132" cy="206" rx="9" ry="30" transform={`rotate(${i * 36} 132 234)`} />)}
      <circle className="fl-art-sun" cx="132" cy="234" r="13" />
      <circle className="fl-art-petal fl-art-o40" cx="276" cy="210" r="44" />
      <circle className="fl-art-petal fl-art-o70" cx="276" cy="210" r="31" />
      <circle className="fl-art-petal" cx="276" cy="210" r="18" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={`b${i}`} className={i % 2 ? 'fl-art-sun' : 'fl-art-petal'} cx={204 + Math.cos(i * 0.8) * (12 + i * 2.5)} cy={150 - i * 7 + Math.sin(i * 0.8) * 8} r="7" />)}
    </svg>
  );
}

const TONES: Record<string, string> = {
  blush: 'var(--uk-color-muted-bg)',
  page: '',
  leaf: 'color-mix(in srgb, var(--uk-color-success) 11%, var(--uk-color-bg))',
};

export default function CollectionSpotlight(p: Props) {
  const { t } = p;
  const stars = p.site?.theme_settings?.card_rating !== false;
  const c = p.collection && typeof p.collection === 'object' ? p.collection : null;
  const items = (Array.isArray(p.products?.items) ? p.products!.items : []).filter((x) => x && typeof x.id === 'string').slice(0, 3);
  const heading = (p.heading ?? '').trim() || c?.name || '';
  if (!heading && !items.length) return null;
  const photo = p.image && typeof p.image === 'object' && p.image.url ? p.image : c?.image ?? null;
  const links = { more: (p.link_href ?? '').trim() ? p.link_href : c?.url };
  const toneKey = p.tone ?? 'leaf';
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: TONES[toneKey] || undefined, ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide">
        <div className={p.image_side === 'right' ? 'fl-spot fl-spot--right' : 'fl-spot'}>
          <div className="fl-spot-photo">{photo ? <Image image={photo} alt="" sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1200px) calc(47vw - 48px), 516px" /> : <Stems />}</div>
          <div className="fl-spot-words">
            {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
            {heading ? <h2 className="uk-heading">{heading}</h2> : null}
            {p.text ? <p className="fl-spot-text">{p.text}</p> : null}
            {p.link_label && links.more ? <a className="uk-button uk-button--primary" href={links.more}>{p.link_label}</a> : null}
            {items.length ? (
              <ul className="fl-minis">
                {items.map((x) => (
                  <li key={x.id}>
                    <a className="fl-mini" href={x.url}>
                      <span className="fl-mini-photo">{x.image ? <Image image={x.image} alt="" sizes="(max-width: 900px) calc(33.33vw - 27px), (max-width: 1200px) calc(15.67vw - 27px), 161px" /> : null}</span>
                      <span className="fl-mini-name">{x.name}</span>
                      <Price price={x.price} compare={x.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} />
                      {stars && x.rating && x.rating.count > 0 ? (
                        <span className="fl-mini-rating">
                          <Stars average={x.rating.average} size={12} />
                          <span aria-hidden="true">{`(${x.rating.count})`}</span>
                          <span className="uk-visually-hidden">{t('product.rated', { average: x.rating.average, count: x.rating.count })}</span>
                        </span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
