import { useId } from 'react';
import { Image, sectionColours } from 'ui-kit';
import type { CollectionData, SiteInfo, Translate } from 'ui-kit';

// Shop by occasion (and, optionally, by recipient): the store's categories as photo tiles with an arched top (or round,
// or square), each its photo and name, linking to the category. With a second list, two tabs switch between them
// without a script (radio buttons; where a browser can't, both lists show). On phones the tiles are one row that swipes
// sideways. A category without a photo gets an original flower drawn in the store's colors. The categories page's
// own list (page_list) has the page's heading.
export const schema = {
  label: 'Occasion tiles',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Shop by occasion' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'All occasions' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/categories' },
    { id: 'tab_one', type: 'text', label: 'First tab', help: 'Shown when there is a second list and both tabs have a name.', default: 'By occasion' },
    { id: 'collections', type: 'collection_list', label: 'Categories', max: 24, default: { from: 'top', limit: 6 } },
    { id: 'tab_two', type: 'text', label: 'Second tab', default: 'By recipient' },
    { id: 'collections_two', type: 'collection_list', label: 'Second list', help: 'Leave empty for no tabs.', max: 24 },
    { id: 'shape', type: 'select', label: 'Tile shape', options: ['arch', 'circle', 'square'], default: 'arch' },
    { id: 'columns', type: 'select', label: 'Tiles in a row', help: 'The most tiles shown in one row.', options: ['6', '5', '4', '3'], default: '6' },
    { id: 'page_list', type: 'select', label: 'The categories page\'s own list', help: 'The heading is the page\'s own heading.', options: ['no', 'yes'], default: 'no' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'blush'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .fl-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: var(--uk-space-6); }
& .fl-head .uk-heading { margin: 0; }
& .fl-tabs { display: inline-flex; gap: 4px; margin: 0 0 var(--uk-space-5); padding: 4px; border: 0; border-radius: var(--uk-radius-pill); background: var(--uk-color-muted-bg); }
& .fl-tab-input { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; }
& .fl-tab { display: inline-flex; align-items: center; min-height: 40px; padding: 0 20px; border-radius: var(--uk-radius-pill); font-size: var(--uk-text-sm); font-weight: 600; color: var(--uk-color-text-muted); cursor: pointer; }
& .fl-tab-input:checked + .fl-tab { background: var(--uk-color-surface); color: var(--uk-color-ink); box-shadow: 0 1px 2px color-mix(in srgb, var(--uk-color-ink) 12%, transparent); }
& .fl-tab-input:focus-visible + .fl-tab { outline: 2px solid var(--uk-color-ink); outline-offset: 2px; }
& .fl-tiles { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: var(--uk-space-5) var(--uk-space-4); margin: 0; padding: 0; list-style: none; }
& .fl-tiles > li { flex: 0 0 calc((100% - (var(--fl-cols, 6) - 1) * var(--uk-space-4)) / var(--fl-cols, 6)); min-width: 0; }
@supports selector(:has(a)) {
  & .fl-tiles.fl-panel--two { display: none; }
  & .fl-body:has(.fl-tab-input:nth-of-type(2):checked) .fl-tiles.fl-panel--one { display: none; }
  & .fl-body:has(.fl-tab-input:nth-of-type(2):checked) .fl-tiles.fl-panel--two { display: flex; }
}
& .fl-tile { display: grid; gap: 14px; color: inherit; text-decoration: none; text-align: center; }
& .fl-tile-photo { position: relative; display: block; overflow: hidden; aspect-ratio: 3 / 4; border-radius: 999px 999px var(--uk-radius-md) var(--uk-radius-md); background: var(--uk-color-tile); }
& .fl-tiles--circle .fl-tile-photo { aspect-ratio: 1; border-radius: 50%; }
& .fl-tiles--square .fl-tile-photo { aspect-ratio: 1; border-radius: var(--uk-radius-image, var(--uk-radius-md)); }
& .fl-tile-photo > img, & .fl-tile-photo > svg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
& .fl-tile-name { font-family: var(--uk-font-heading); font-size: var(--uk-heading-sm); line-height: 1.2; color: var(--uk-color-heading); }
& .fl-tile:hover .fl-tile-name { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-tile:focus-visible { outline: none; }
& .fl-tile:focus-visible .fl-tile-photo { outline: 2px solid var(--uk-color-ink); outline-offset: 3px; }
& .fl-bg-1 { background: var(--uk-color-accent-soft); }
& .fl-bg-2 { background: var(--uk-color-muted-bg); }
& .fl-bg-3 { background: color-mix(in srgb, var(--uk-color-highlight) 22%, var(--uk-color-bg)); }
& .fl-bg-4 { background: color-mix(in srgb, var(--uk-color-success) 14%, var(--uk-color-bg)); }
& .fl-art-stem { fill: none; stroke: var(--uk-color-success); stroke-width: 3; stroke-linecap: round; }
& .fl-art-leaf { fill: var(--uk-color-success); }
& .fl-art-sun { fill: var(--uk-color-highlight); }
& .fl-art-petal { fill: var(--uk-color-accent); }
& .fl-art-deep { fill: var(--uk-color-accent-strong); }
& .fl-art-white { fill: var(--uk-color-surface); stroke: var(--uk-color-line-strong); stroke-width: 1; }
& .fl-art-o40 { opacity: .4; }
& .fl-art-o70 { opacity: .7; }
@media (max-width: 760px) {
  & .fl-tiles { flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; margin: 0 calc(-1 * var(--uk-gutter)); padding: 0 var(--uk-gutter) 4px; scroll-padding: 0 var(--uk-gutter); }
  & .fl-tiles > li { flex: 0 0 40%; scroll-snap-align: start; }
  & .fl-tiles::-webkit-scrollbar { display: none; }
  & .fl-tiles--page { flex-wrap: wrap; overflow: visible; margin: 0; padding: 0; }
  & .fl-tiles--page > li { flex-basis: calc(50% - var(--uk-space-4) / 2); }
  & .fl-tile-name { font-size: var(--uk-text-md); }
}
@media (prefers-reduced-motion: no-preference) {
  & .fl-tile-photo > img, & .fl-tile-photo > svg { transition: transform .7s cubic-bezier(.2, .7, .2, 1); }
  & .fl-tile:hover .fl-tile-photo > img, & .fl-tile:hover .fl-tile-photo > svg { transform: scale(1.05); }
  & .fl-tile-name { transition: color .2s ease; }
}
`;

type Props = {
  t: Translate; site?: SiteInfo;
  eyebrow?: string; heading?: string; link_label?: string; link_href?: string; tab_one?: string; collections?: CollectionData[] | null; tab_two?: string;
  collections_two?: CollectionData[] | null; shape?: string; columns?: string; page_list?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

// An original flower in the store's colors, for a category without a photo: kind picks it (daisy, peony, tulip, sprig).
function Bloom({ kind }: { kind: number }) {
  const k = kind % 4;
  return (
    <svg viewBox="0 0 120 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path className="fl-art-stem" d="M60 160 C 58 132, 62 112, 60 84" />
      <path className="fl-art-leaf" d="M60 134 C 44 132, 34 122, 32 108 C 46 108, 58 118, 60 134 Z" />
      <path className="fl-art-leaf fl-art-o70" d="M61 120 C 76 118, 86 108, 88 96 C 74 96, 63 106, 61 120 Z" />
      {k === 0 ? (
        <>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <ellipse key={i} className="fl-art-white" cx="60" cy="44" rx="6" ry="18" transform={`rotate(${i * 36} 60 62)`} />)}
          <circle className="fl-art-sun" cx="60" cy="62" r="9" />
        </>
      ) : k === 1 ? (
        <>
          <circle className="fl-art-petal fl-art-o40" cx="60" cy="62" r="30" />
          <circle className="fl-art-petal fl-art-o70" cx="60" cy="62" r="21" />
          <circle className="fl-art-petal" cx="60" cy="62" r="12" />
        </>
      ) : k === 2 ? (
        <>
          <path className="fl-art-deep" d="M42 66 C 40 46, 46 34, 60 28 C 74 34, 80 46, 78 66 C 70 76, 50 76, 42 66 Z" />
          <path className="fl-art-petal fl-art-o70" d="M60 28 C 55 42, 55 60, 60 74 C 65 60, 65 42, 60 28 Z" />
        </>
      ) : (
        <>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} className={i % 2 ? 'fl-art-sun' : 'fl-art-petal'} cx={60 + Math.cos(i * 0.8) * (10 + i * 2)} cy={58 - i * 4 + Math.sin(i * 0.8) * 6} r="5" />)}
        </>
      )}
    </svg>
  );
}

function Tiles({ list, shape, page, level, panel, cols }: { list: CollectionData[]; shape: string; page: boolean; level: 2 | 3; panel: string; cols: number }) {
  // a tile's width: 40% of the scroller up to 760 px (the categories page: half the container), else cols in a row
  const at = (n: number) => Math.round(n * 100) / 100;
  const gaps = (cols - 1) * 16;
  const sizes = `(max-width: 760px) ${page ? 'calc(50vw - 32px)' : 'calc(40vw - 19px)'}, (max-width: 900px) calc(${at(100 / cols)}vw - ${at((48 + gaps) / cols)}px), (max-width: 1200px) calc(${at(100 / cols)}vw - ${at((96 + gaps) / cols)}px), ${at((1104 - gaps) / cols)}px`;
  const name = (text: string) => (level === 2
    ? <h2 className="fl-tile-name" style={{ margin: 0, fontWeight: 'var(--uk-font-heading-weight, 500)' }}>{text}</h2>
    : <h3 className="fl-tile-name" style={{ margin: 0, fontWeight: 'var(--uk-font-heading-weight, 500)' }}>{text}</h3>);
  return (
    <ul className={`fl-tiles fl-tiles--${shape}${page ? ' fl-tiles--page' : ''} ${panel}`}>
      {list.map((c, i) => (
        <li key={c.id}>
          <a className="fl-tile" href={c.url}>
            <span className={c.image ? 'fl-tile-photo' : `fl-tile-photo fl-bg-${(i % 4) + 1}`}>
              {c.image ? <Image image={c.image} alt="" sizes={sizes} /> : <Bloom kind={i} />}
            </span>
            {name(c.name)}
          </a>
        </li>
      ))}
    </ul>
  );
}

const SHAPES = ['arch', 'circle', 'square'];

export default function OccasionTiles(p: Props) {
  const { t, site } = p;
  const id = useId();
  const one = (Array.isArray(p.collections) ? p.collections : []).filter((c) => c && typeof c.url === 'string');
  const two = (Array.isArray(p.collections_two) ? p.collections_two : []).filter((c) => c && typeof c.url === 'string');
  const own = p.page_list === 'yes' && site?.page.kind === 'categories';
  if (!one.length && !two.length && !(own && t('collection.no_categories'))) return null;
  const shape = SHAPES.includes(p.shape ?? '') ? (p.shape as string) : 'arch';
  // two lists with a label each are two tabs; without both labels they are one row of tiles
  const tabs = one.length > 0 && two.length > 0 && !own && !!p.tab_one?.trim() && !!p.tab_two?.trim();
  const first = tabs || own || !one.length ? one : [...one, ...two.filter((c) => !one.some((x) => x.id === c.id))];
  const level = p.heading && !own ? 3 : 2;
  const cols = Math.min(Math.max(Number(p.columns) || 6, 3), 6);
  return (
    <section style={{ padding: own ? 'var(--uk-space-7) 0 var(--uk-section-md)' : 'var(--uk-section-md) 0', background: p.tone === 'blush' ? 'var(--uk-color-muted-bg)' : undefined, ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide">
        {own && !p.heading && site?.page.title ? <h1 className="uk-visually-hidden">{site.page.title}</h1> : null}
        {p.eyebrow || p.heading || p.link_label ? (
          <div className="fl-head">
            <div>
              {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
              {p.heading ? (own ? <h1 className="uk-heading uk-heading--xl">{p.heading}</h1> : <h2 className="uk-heading">{p.heading}</h2>) : null}
            </div>
            {p.link_label && !own ? <a className="uk-link" href={p.link_href}>{p.link_label}</a> : null}
          </div>
        ) : null}
        <div className="fl-body" style={{ '--fl-cols': String(cols) } as Record<string, string>}>
          {tabs ? (
            <fieldset className="fl-tabs">
              <legend className="uk-visually-hidden">{t('occasions.tabs') || p.heading}</legend>
              <input className="fl-tab-input" type="radio" name={`${id}-tabs`} id={`${id}-one`} defaultChecked />
              <label className="fl-tab" htmlFor={`${id}-one`}>{p.tab_one}</label>
              <input className="fl-tab-input" type="radio" name={`${id}-tabs`} id={`${id}-two`} />
              <label className="fl-tab" htmlFor={`${id}-two`}>{p.tab_two}</label>
            </fieldset>
          ) : null}
          {one.length ? <Tiles list={first} shape={shape} page={own} level={level} panel="fl-panel--one" cols={cols} /> : null}
          {tabs ? <Tiles list={two} shape={shape} page={false} level={level} panel="fl-panel--two" cols={cols} /> : two.length && !one.length ? <Tiles list={two} shape={shape} page={own} level={level} panel="" cols={cols} /> : null}
          {own && !one.length && !two.length ? <p style={{ margin: 0, color: 'var(--uk-color-text-muted)' }}>{t('collection.no_categories')}</p> : null}
        </div>
      </div>
    </section>
  );
}
