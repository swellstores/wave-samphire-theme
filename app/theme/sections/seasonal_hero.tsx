import type { ReactNode } from 'react';
import { Icon, Image, safeUrl, sectionColours } from 'ui-kit';
import type { CollectionData, ImageData, SiteInfo } from 'ui-kit';

// The home page's opening: a seasonal photo in an arched frame beside the words (or full width behind them), a
// headline whose *starred* words turn to the italic accent, two buttons, up to three promises the merchant writes (none
// by default: they are claims), and pills for the store's own categories (occasions). Without a photo, an original
// bouquet drawn in the store's colors, so a new store looks finished. The headline is the page's h1 on the home page,
// an h2 elsewhere (a content page's own title, from page_content above it, is that page's h1).
export const schema = {
  label: 'Seasonal hero',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Headline', help: 'Put *stars* around words to set them in italics.', default: 'Flowers for *every* occasion' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Shop bouquets, plants and gifts.' },
    { id: 'primary_label', type: 'text', label: 'Main button', default: 'Shop flowers' },
    { id: 'primary_href', type: 'url', label: 'Main button link', default: '/products' },
    { id: 'secondary_label', type: 'text', label: 'Second button', default: 'Browse occasions' },
    { id: 'secondary_href', type: 'url', label: 'Second button link', default: '/categories' },
    { id: 'image', type: 'image', label: 'Photo', help: 'Leave empty to show a bouquet drawn in your colors.' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['arch', 'full'], default: 'arch' },
    { id: 'decor', type: 'select', label: 'Sun and ring beside the arch', options: ['show', 'hide'], default: 'show' },
    {
      id: 'promises', type: 'list', label: 'Promises under the buttons', help: 'List only what you offer.', max: 3,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'gift', 'leaf', 'heart', 'clock', 'sparkle'], default: 'truck' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    { id: 'show_occasions', type: 'select', label: 'Category pills', options: ['show', 'hide'], default: 'show' },
    { id: 'occasions_label', type: 'text', label: 'Label before the category pills', default: 'Shop for' },
    { id: 'occasions', type: 'collection_list', label: 'Pill categories', max: 8, default: { from: 'top', limit: 6 } },
    { id: 'tone', type: 'select', label: 'Background', options: ['blush', 'page', 'peony'], default: 'blush' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& :is(h1, h2, h3, p, li) { overflow-wrap: anywhere; }
& .fl-hero { position: relative; overflow: hidden; }
& .fl-hero-grid { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: clamp(32px, 6vw, 96px); align-items: center; }
& .fl-hero-words { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-5); justify-items: start; max-width: 620px; }
& .fl-hero .uk-heading { margin: 0; font-size: var(--uk-heading-display); line-height: 1.02; }
& .fl-hero .uk-heading em { font-style: italic; font-weight: 400; color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-hero-text { margin: 0; max-width: 34em; font-size: var(--uk-text-lg); line-height: 1.55; color: var(--uk-color-text-muted); }
& .fl-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
& .fl-promises { display: flex; flex-wrap: wrap; gap: 8px 20px; margin: 0; padding: 0; list-style: none; font-size: var(--uk-text-sm); font-weight: 500; }
& .fl-promises li { display: inline-flex; align-items: center; gap: 8px; }
& .fl-promises .uk-icon { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-pills { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; padding: 0; list-style: none; }
& .fl-pills-label { margin-inline-end: 4px; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .fl-pill { display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; border-radius: var(--uk-radius-pill); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); color: var(--uk-color-ink); font-size: var(--uk-text-sm); font-weight: 500; text-decoration: none; }
& .fl-pill:hover { box-shadow: inset 0 0 0 1.5px var(--uk-color-accent); color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-frame { position: relative; aspect-ratio: 4 / 5; border-radius: 999px 999px var(--uk-radius-lg) var(--uk-radius-lg); overflow: hidden; background: var(--uk-color-tile); }
& .fl-frame > img, & .fl-frame > svg { width: 100%; height: 100%; object-fit: cover; }
& .fl-dot { position: absolute; z-index: 1; border-radius: 50%; pointer-events: none; }
& .fl-dot--sun { width: 22%; aspect-ratio: 1; inset-inline-start: -6%; bottom: 12%; background: var(--uk-color-highlight); }
& .fl-dot--ring { width: 30%; aspect-ratio: 1; inset-inline-end: -8%; top: 6%; box-shadow: inset 0 0 0 2px var(--uk-color-accent); }
& .fl-full { position: relative; min-height: min(86vh, 760px); display: grid; align-items: end; }
& .fl-full-photo { position: absolute; inset: 0; }
& .fl-full-photo > img, & .fl-full-photo > svg { width: 100%; height: 100%; object-fit: cover; }
& .fl-full-panel { position: relative; z-index: 1; margin: 0 0 clamp(24px, 6vw, 72px); padding: clamp(24px, 4vw, 48px); border-radius: var(--uk-radius-lg); background: var(--uk-color-bg); max-width: 640px; }
& .fl-art-tile { fill: var(--uk-color-tile); }
& .fl-art-band { fill: var(--uk-color-muted-bg); }
& .fl-art-stem { fill: none; stroke: var(--uk-color-success); stroke-width: 4; stroke-linecap: round; }
& .fl-art-leaf { fill: var(--uk-color-success); }
& .fl-art-sun { fill: var(--uk-color-highlight); }
& .fl-art-deep { fill: var(--uk-color-accent-strong); }
& .fl-art-petal { fill: var(--uk-color-accent); }
& .fl-art-o35 { opacity: .35; }
& .fl-art-o60 { opacity: .6; }
& .fl-art-o80 { opacity: .8; }
& .fl-art-curl { fill: none; stroke: var(--uk-color-bg); stroke-width: 2.5; stroke-linecap: round; opacity: .7; }
& .fl-art-white { fill: var(--uk-color-surface); stroke: var(--uk-color-line-strong); stroke-width: 1; }
& .fl-art-paper { fill: var(--uk-color-surface); stroke: var(--uk-color-line-strong); stroke-width: 2; }
& .fl-art-fold { fill: none; stroke: var(--uk-color-line-strong); stroke-width: 2; }
& .fl-art-ribbon { fill: none; stroke: var(--uk-color-accent); stroke-width: 4; stroke-linecap: round; }
@media (max-width: 900px) {
  & .fl-hero-grid { grid-template-columns: minmax(0, 1fr); }
  & .fl-hero-actions { width: 100%; }
  & .fl-hero-actions .uk-button { flex: 1 1 auto; }
  & .fl-frame { max-width: 520px; width: 100%; margin: 0 auto; aspect-ratio: 5 / 5; }
  & .fl-full { min-height: 0; padding-top: 52vw; }
}
@media (prefers-reduced-motion: no-preference) {
  & .fl-frame > img, & .fl-full-photo > img { animation: settle 1.6s cubic-bezier(.2, .7, .2, 1) both; }
  & .fl-hero-words > * { animation: rise .9s cubic-bezier(.2, .7, .2, 1) both; }
  & .fl-hero-words > :nth-child(2) { animation-delay: .08s; }
  & .fl-hero-words > :nth-child(3) { animation-delay: .16s; }
  & .fl-hero-words > :nth-child(n+4) { animation-delay: .24s; }
  & .fl-pill { transition: box-shadow .2s ease, color .2s ease; }
}
@keyframes settle { from { transform: scale(1.06); } }
@keyframes rise { from { opacity: 0; transform: translateY(16px); } }
`;

type Promise = { icon?: string; text?: string };
type Props = {
  site?: SiteInfo;
  eyebrow?: string; heading?: string; text?: string; primary_label?: string; primary_href?: string; secondary_label?: string; secondary_href?: string;
  image?: ImageData | null; layout?: string; decor?: string; promises?: Promise[]; show_occasions?: string; occasions_label?: string; occasions?: CollectionData[] | null; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

// A headline's *starred* words as italics (text only: React escapes it).
function starred(text: string): ReactNode[] {
  return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

// An original bouquet in the store's colors (classes in styles): a paper cone, a ribbon, a peony, a daisy, a tulip and
// sprigs of berries.
function Bouquet() {
  return (
    <svg className="fl-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect className="fl-art-tile" width="400" height="500" />
      <circle className="fl-art-band" cx="320" cy="96" r="54" />
      <path className="fl-art-stem" d="M200 420 C 190 330, 150 260, 132 196" />
      <path className="fl-art-stem" d="M200 420 C 205 320, 236 250, 262 176" />
      <path className="fl-art-stem" d="M200 420 C 199 300, 200 210, 204 128" />
      <path className="fl-art-stem" d="M200 420 C 180 340, 108 300, 84 250" />
      <path className="fl-art-stem" d="M200 420 C 222 340, 300 300, 318 240" />
      <path className="fl-art-leaf" d="M150 300 C 120 300, 96 282, 88 256 C 118 254, 142 270, 150 300 Z" />
      <path className="fl-art-leaf" d="M252 290 C 284 292, 306 274, 314 248 C 284 246, 260 262, 252 290 Z" />
      <path className="fl-art-leaf" d="M196 250 C 176 236, 170 214, 176 192 C 196 204, 204 226, 196 250 Z" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <circle key={`s${i}`} className="fl-art-sun" cx={84 + Math.cos(i * 0.7) * 14} cy={244 + Math.sin(i * 0.7) * 14} r="5" />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={`b${i}`} className="fl-art-deep" cx={318 + Math.cos(i * 0.9 + 1) * 12} cy={234 + Math.sin(i * 0.9 + 1) * 12} r="4.5" />)}
      <circle className="fl-art-petal fl-art-o35" cx="132" cy="192" r="46" />
      <circle className="fl-art-petal fl-art-o60" cx="132" cy="192" r="34" />
      <circle className="fl-art-petal" cx="132" cy="192" r="21" />
      <path className="fl-art-curl" d="M118 186 C 126 176, 140 176, 146 188" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <ellipse key={`d${i}`} className="fl-art-white" cx="262" cy="148" rx="8" ry="25" transform={`rotate(${i * 30} 262 172)`} />)}
      <circle className="fl-art-sun" cx="262" cy="172" r="12" />
      <path className="fl-art-deep" d="M182 128 C 180 96, 188 78, 204 70 C 220 78, 228 96, 226 128 C 214 140, 194 140, 182 128 Z" />
      <path className="fl-art-petal fl-art-o80" d="M204 70 C 198 92, 198 116, 204 136 C 210 116, 210 92, 204 70 Z" />
      <path className="fl-art-paper" d="M146 352 L 254 352 L 222 470 L 178 470 Z" />
      <path className="fl-art-fold" d="M146 352 L 200 380 L 254 352" />
      <path className="fl-art-petal" d="M200 384 C 176 368, 164 378, 172 392 C 180 404, 196 394, 200 384 C 204 394, 220 404, 228 392 C 236 378, 224 368, 200 384 Z" />
      <path className="fl-art-ribbon" d="M196 388 L 184 420 M 204 388 L 216 420" />
    </svg>
  );
}

const TONES: Record<string, Record<string, string>> = {
  blush: { background: 'var(--uk-color-muted-bg)' },
  page: {},
  peony: { background: 'var(--uk-color-accent-soft)' },
};

export default function SeasonalHero(p: Props) {
  const heading = (p.heading ?? '').trim();
  const pills = p.show_occasions === 'hide' ? [] : (Array.isArray(p.occasions) ? p.occasions : []).filter((c) => c && typeof c.url === 'string');
  const promises = (Array.isArray(p.promises) ? p.promises : []).filter((x) => x && typeof x.text === 'string' && x.text.trim());
  const photo = p.image && typeof p.image === 'object' && p.image.url ? p.image : null;
  const links = { primary: safeUrl(p.primary_href), secondary: safeUrl(p.secondary_href) };
  const full = p.layout === 'full';
  const top = !p.site || p.site.page.kind === 'home';
  const words = (
    <div className="fl-hero-words">
      {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
      {heading ? (top ? <h1 className="uk-heading">{starred(heading)}</h1> : <h2 className="uk-heading">{starred(heading)}</h2>) : top && p.site?.store.name ? <h1 className="uk-heading">{p.site.store.name}</h1> : null}
      {p.text ? <p className="fl-hero-text">{p.text}</p> : null}
      {(p.primary_label && links.primary) || (p.secondary_label && links.secondary) ? (
        <div className="fl-hero-actions">
          {p.primary_label && links.primary ? <a className="uk-button uk-button--primary" href={links.primary}>{p.primary_label}</a> : null}
          {p.secondary_label && links.secondary ? <a className="uk-button uk-button--secondary" href={links.secondary}>{p.secondary_label}</a> : null}
        </div>
      ) : null}
      {promises.length ? (
        <ul className="fl-promises">
          {promises.map((x, i) => <li key={i}><Icon name={(['truck', 'gift', 'leaf', 'heart', 'clock', 'sparkle'].includes(x.icon ?? '') ? x.icon : 'truck') as 'truck'} size={18} />{x.text}</li>)}
        </ul>
      ) : null}
      {pills.length ? (
        <ul className="fl-pills">
          {p.occasions_label ? <li className="fl-pills-label" aria-hidden="true">{p.occasions_label}</li> : null}
          {pills.map((c) => <li key={c.id}><a className="fl-pill" href={c.url}>{c.name}</a></li>)}
        </ul>
      ) : null}
    </div>
  );
  const art = photo ? <Image image={photo} sizes={full ? '100vw' : '(max-width: 568px) calc(100vw - 48px), (max-width: 900px) 520px, (max-width: 1200px) calc(44.65vw - 46px), 490px'} priority /> : <Bouquet />;
  const toneKey = p.tone ?? 'blush';
  const tone = TONES[toneKey] ?? TONES.blush;
  if (full) {
    return (
      <section className="fl-hero" style={{ padding: 0, background: tone.background, ...sectionColours(p) }}>
        <div className="fl-full">
          <div className="fl-full-photo">{art}</div>
          <div className="uk-container uk-container--wide">
            <div className="fl-full-panel">{words}</div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="fl-hero" style={{ padding: 'clamp(40px, 7vw, 96px) 0', background: tone.background, ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide">
        <div className="fl-hero-grid">
          {words}
          <div style={{ position: 'relative' }}>
            {p.decor === 'hide' ? null : <span className="fl-dot fl-dot--sun" aria-hidden="true" />}
            {p.decor === 'hide' ? null : <span className="fl-dot fl-dot--ring" aria-hidden="true" />}
            <div className="fl-frame">{art}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
