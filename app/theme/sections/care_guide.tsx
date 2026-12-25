import { Icon, sectionColours } from 'ui-kit';

// How to keep flowers fresh: the merchant's numbered steps (shipped with plain advice for cut flowers, which any
// florist can rewrite), each with an icon, a title and a line, beside a heading and an intro. On the product page it
// follows the buy box (which already shows the product's own care notes from its attributes); on the care page it is
// the guide itself. A link can lead on to the full guide.
export const schema = {
  label: 'Care guide',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Flower care' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Keep them fresh for longer' },
    { id: 'intro', type: 'textarea', label: 'Intro', default: 'A few minutes of care when they arrive keeps a bouquet beautiful for days.' },
    {
      id: 'steps', type: 'list', label: 'Steps', max: 6,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['ruler', 'droplet', 'leaf', 'clock', 'sparkle', 'heart', 'check'], default: 'leaf' },
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'text', type: 'textarea', label: 'Text' },
      ],
      default: [
        { icon: 'ruler', title: 'Trim the stems', text: 'Cut a little from each stem at an angle before they go into water.' },
        { icon: 'droplet', title: 'Fresh, cool water', text: 'Use a clean vase and change the water every two days.' },
        { icon: 'leaf', title: 'Clear the water line', text: 'Remove any leaves that would sit below the water.' },
        { icon: 'sparkle', title: 'Find a cool spot', text: 'Keep them away from direct sun, heaters and ripening fruit.' },
      ],
    },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/pages/care' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['row', 'list'], default: 'row' },
    { id: 'tone', type: 'select', label: 'Background', options: ['blush', 'page', 'leaf'], default: 'blush' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& :is(h1, h2, h3, p) { overflow-wrap: anywhere; }
& .fl-care { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 2fr); gap: clamp(28px, 5vw, 72px); align-items: start; }
& .fl-care--list { grid-template-columns: minmax(0, 1fr); max-width: 760px; }
& .fl-care-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-4); justify-items: start; }
& .fl-care-head .uk-heading { margin: 0; }
& .fl-care-intro { margin: 0; color: var(--uk-color-text-muted); font-size: var(--uk-text-lg); line-height: 1.55; }
& .fl-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--uk-space-4); margin: 0; padding: 0; list-style: none; counter-reset: step; }
& .fl-care--list .fl-steps { grid-template-columns: minmax(0, 1fr); }
& .fl-step { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; align-content: start; padding: var(--uk-space-5); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); counter-increment: step; }
& .fl-care--list .fl-step { grid-template-columns: auto minmax(0, 1fr); column-gap: var(--uk-space-4); }
& .fl-step-icon { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--uk-color-accent-soft); color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-care--list .fl-step-icon { grid-row: span 2; }
& .fl-step::after { content: counter(step, decimal-leading-zero); position: absolute; top: var(--uk-space-5); inset-inline-end: var(--uk-space-5); font-family: var(--uk-font-heading); font-size: var(--uk-text-lg); color: var(--uk-color-text-subtle); }
& .fl-step-title { margin: 6px 0 0; font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 500); font-size: var(--uk-heading-sm); line-height: 1.2; color: var(--uk-color-heading); }
& .fl-care--list .fl-step-title { margin: 0; }
& .fl-step-text { margin: 0; font-size: var(--uk-text-sm); line-height: 1.55; color: var(--uk-color-text-muted); }
@media (max-width: 900px) {
  & .fl-care { grid-template-columns: minmax(0, 1fr); }
  & .fl-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--uk-space-3); }
  & .fl-step { padding: var(--uk-space-4); }
  & .fl-step::after { top: var(--uk-space-4); inset-inline-end: var(--uk-space-4); }
}
@media (max-width: 480px) {
  & .fl-steps { grid-template-columns: minmax(0, 1fr); }
}
`;

type Step = { icon?: string; title?: string; text?: string };
type Props = {
  eyebrow?: string; heading?: string; intro?: string; steps?: Step[]; link_label?: string; link_href?: string; layout?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

const ICONS = ['ruler', 'droplet', 'leaf', 'clock', 'sparkle', 'heart', 'check'];
const TONES: Record<string, string> = {
  blush: 'var(--uk-color-muted-bg)',
  page: '',
  leaf: 'color-mix(in srgb, var(--uk-color-success) 11%, var(--uk-color-bg))',
};

export default function CareGuide(p: Props) {
  const steps = (Array.isArray(p.steps) ? p.steps : []).filter((s) => s && (s.title || s.text));
  if (!steps.length && !p.heading) return null;
  const toneKey = p.tone ?? 'blush';
  const links = { more: p.link_href };
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: TONES[toneKey] || undefined, ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide">
        <div className={p.layout === 'list' ? 'fl-care fl-care--list' : 'fl-care'}>
          <div className="fl-care-head">
            {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
            {p.heading ? <h2 className="uk-heading">{p.heading}</h2> : null}
            {p.intro ? <p className="fl-care-intro">{p.intro}</p> : null}
            {p.link_label && links.more ? <a className="uk-link" href={links.more}>{p.link_label}</a> : null}
          </div>
          {steps.length ? (
            <ol className="fl-steps">
              {steps.map((s, i) => (
                <li key={i} className="fl-step">
                  <span className="fl-step-icon"><Icon name={(ICONS.includes(s.icon ?? '') ? s.icon : 'leaf') as 'leaf'} size={22} /></span>
                  {s.title ? <h3 className="fl-step-title">{s.title}</h3> : null}
                  {s.text ? <p className="fl-step-text">{s.text}</p> : null}
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>
    </section>
  );
}
