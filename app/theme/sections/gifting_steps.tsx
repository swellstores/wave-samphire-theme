import { Icon, sectionColours } from 'ui-kit';

// How sending works (or how a subscription works): a centered heading and three or four steps on one line joined by a
// dotted stem, each a numbered bloom with an icon, a title and a line, then an optional button. The words are the
// merchant's; the shipped ones describe what this theme does (choose, pick a day, add a message) and promise nothing
// more.
export const schema = {
  label: 'Gifting steps',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Sending flowers' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'How it works' },
    { id: 'intro', type: 'textarea', label: 'Intro' },
    {
      id: 'steps', type: 'list', label: 'Steps', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['gift', 'clock', 'mail', 'truck', 'heart', 'leaf', 'sparkle', 'pin', 'chat'], default: 'gift' },
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'text', type: 'textarea', label: 'Text' },
      ],
      default: [
        { icon: 'gift', title: 'Choose their flowers', text: 'A bouquet, a plant or a gift, in the size that feels right.' },
        { icon: 'clock', title: 'Pick the day', text: 'Choose the delivery day before you add it to your basket.' },
        { icon: 'mail', title: 'Add a message', text: 'Write a few words for the card that goes with it.' },
      ],
    },
    { id: 'button_label', type: 'text', label: 'Button' },
    { id: 'button_href', type: 'url', label: 'Button link', default: '/products' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'blush', 'peony'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& :is(h1, h2, h3, p) { overflow-wrap: anywhere; }
& .fl-how { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-7); justify-items: center; text-align: center; }
& .fl-how-head { display: grid; gap: var(--uk-space-3); justify-items: center; max-width: 640px; }
& .fl-how-head .uk-heading { margin: 0; }
& .fl-how-intro { margin: 0; color: var(--uk-color-text-muted); font-size: var(--uk-text-lg); }
& .fl-how-list { position: relative; display: grid; grid-template-columns: repeat(var(--fl-n, 3), minmax(0, 1fr)); gap: var(--uk-space-6); width: 100%; margin: 0; padding: 0; list-style: none; counter-reset: step; }
& .fl-how-list::before { content: ""; position: absolute; top: 36px; inset-inline: calc(50% / var(--fl-n, 3)); border-top: 2px dotted var(--uk-color-line-strong); }
& .fl-how-step { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; align-content: start; justify-items: center; counter-increment: step; }
& .fl-how-bloom { position: relative; display: grid; place-items: center; width: 72px; height: 72px; border-radius: 50%; background: var(--uk-color-accent-soft); color: var(--uk-color-accent-text, var(--uk-color-accent)); box-shadow: 0 0 0 8px var(--fl-ring, var(--uk-color-bg)); }
& .fl-how-bloom::after { content: counter(step); position: absolute; top: -4px; inset-inline-end: -4px; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--uk-color-accent); color: var(--uk-color-on-accent); font-size: 13px; font-weight: 700; }
& .fl-how-title { margin: 8px 0 0; font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 500); font-size: var(--uk-heading-sm); line-height: 1.2; color: var(--uk-color-heading); }
& .fl-how-text { margin: 0; max-width: 26em; font-size: var(--uk-text-sm); line-height: 1.55; color: var(--uk-color-text-muted); }
@media (max-width: 760px) {
  & .fl-how { justify-items: stretch; text-align: start; }
  & .fl-how-head { justify-items: start; }
  & .fl-how-list { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-5); }
  & .fl-how-list::before { top: 36px; bottom: 36px; inset-inline: 35px auto; border-top: 0; border-inline-start: 2px dotted var(--uk-color-line-strong); }
  & .fl-how-step { grid-template-columns: 72px minmax(0, 1fr); column-gap: var(--uk-space-4); justify-items: start; align-items: center; }
  & .fl-how-bloom { grid-row: span 2; }
  & .fl-how-title { margin: 0; align-self: end; }
  & .fl-how-text { align-self: start; }
}
`;

type Step = { icon?: string; title?: string; text?: string };
type Props = {
  eyebrow?: string; heading?: string; intro?: string; steps?: Step[]; button_label?: string; button_href?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

const ICONS = ['gift', 'clock', 'mail', 'truck', 'heart', 'leaf', 'sparkle', 'pin', 'chat'];
const TONES: Record<string, string> = { page: '', blush: 'var(--uk-color-muted-bg)', peony: 'var(--uk-color-accent-soft)' };

export default function GiftingSteps(p: Props) {
  const steps = (Array.isArray(p.steps) ? p.steps : []).filter((s) => s && (s.title || s.text)).slice(0, 4);
  if (!steps.length) return null;
  const toneKey = p.tone ?? 'page';
  const links = { button: p.button_href };
  const bg = TONES[toneKey] || '';
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: bg || undefined, '--fl-ring': p.background_colour ? undefined : bg || undefined, ...sectionColours(p) } as Record<string, string | undefined>}>
      <div className="uk-container uk-container--wide">
        <div className="fl-how">
          {p.eyebrow || p.heading || p.intro ? (
            <div className="fl-how-head">
              {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
              {p.heading ? <h2 className="uk-heading">{p.heading}</h2> : null}
              {p.intro ? <p className="fl-how-intro">{p.intro}</p> : null}
            </div>
          ) : null}
          <ol className="fl-how-list" style={{ '--fl-n': String(steps.length) } as Record<string, string>}>
            {steps.map((s, i) => (
              <li key={i} className="fl-how-step">
                <span className="fl-how-bloom"><Icon name={(ICONS.includes(s.icon ?? '') ? s.icon : 'gift') as 'gift'} size={28} /></span>
                {s.title ? <h3 className="fl-how-title">{s.title}</h3> : null}
                {s.text ? <p className="fl-how-text">{s.text}</p> : null}
              </li>
            ))}
          </ol>
          {p.button_label && links.button ? <a className="uk-button uk-button--primary" href={links.button}>{p.button_label}</a> : null}
        </div>
      </div>
    </section>
  );
}
