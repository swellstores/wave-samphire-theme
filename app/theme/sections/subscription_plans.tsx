import { Image, sectionColours } from 'ui-kit';
import type { ImageData, ProductData, ProductList, SubscriptionPlan, Translate } from 'ui-kit';

// Flower subscriptions: the picked product's own plans (Swell's purchase options) as cards, each its name, its price a
// delivery, how often it comes (its delivery schedule, else its billing), the saving against buying once ("Save 15%",
// from Swell's prices), how many deliveries it runs and its description, with a button to the product, where the core
// buy box takes the order. The plan with the biggest saving is marked. Beside them, the merchant's words and an
// optional photo. The product is the one picked, else the first of the store's best sellers that has plans, so a store
// with a subscription shows it without setup; nothing without one.
export const schema = {
  label: 'Subscription plans',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Subscriptions' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Flower subscriptions' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Choose how often they arrive.' },
    { id: 'product', type: 'product', label: 'Subscription product', help: 'Leave empty to use the first best seller with plans.' },
    { id: 'products', type: 'product_list', label: 'Where to look when none is picked', max: 24, default: { from: 'all', sort: 'best_selling', limit: 24 } },
    { id: 'image', type: 'image', label: 'Photo', help: 'Leave empty to use the product\'s photo.' },
    { id: 'button_label', type: 'text', label: 'Button under the plans', help: 'Leave empty for no button.', default: 'See the bouquet' },
    { id: 'tone', type: 'select', label: 'Background', options: ['blush', 'page', 'peony'], default: 'peony' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .fl-subs { display: grid; grid-template-columns: minmax(0, .75fr) minmax(0, 1.25fr); gap: clamp(32px, 5vw, 72px); align-items: center; }
& .fl-subs-words { display: grid; gap: var(--uk-space-4); justify-items: start; }
& .fl-subs-words .uk-heading { margin: 0; }
& .fl-subs-text { margin: 0; max-width: 32em; color: var(--uk-color-text-muted); font-size: var(--uk-text-lg); line-height: 1.55; }
& .fl-subs-photo { position: relative; width: 100%; max-width: 300px; margin-top: var(--uk-space-3); overflow: hidden; aspect-ratio: 1; border-radius: 50%; background: var(--uk-color-tile); }
& .fl-subs-photo > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
& .fl-plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--uk-space-4); margin: 0; padding: 0; list-style: none; }
& .fl-plan { position: relative; display: grid; gap: 8px; align-content: start; height: 100%; padding: var(--uk-space-5); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .fl-plan--best { box-shadow: inset 0 0 0 2px var(--uk-color-accent); }
& .fl-plan-name { margin: 0; font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 500); font-size: var(--uk-heading-sm); line-height: 1.2; color: var(--uk-color-heading); }
& .fl-plan-every { margin: 0; font-size: var(--uk-text-sm); font-weight: 600; color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .fl-plan-price { margin: 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .fl-plan-price strong { font-size: var(--uk-text-xl); font-weight: 700; color: var(--uk-color-ink); font-variant-numeric: tabular-nums; }
& .fl-plan-note { margin: 0; font-size: var(--uk-text-xs); color: var(--uk-color-text-muted); }
& .fl-plan-save { justify-self: start; display: inline-flex; padding: 4px 10px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-highlight) 40%, var(--uk-color-bg)); color: var(--uk-color-ink); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--uk-color-highlight) 70%, var(--uk-color-bg)); font-size: 12px; font-weight: 700; }
& .fl-plan-go { margin-top: 6px; justify-self: start; font-size: var(--uk-text-sm); font-weight: 700; color: var(--uk-color-accent-text, var(--uk-color-accent)); text-decoration: underline; text-underline-offset: 4px; }
& .fl-plan-go::after { content: ""; position: absolute; inset: 0; }
& .fl-plan:hover { box-shadow: inset 0 0 0 2px var(--uk-color-accent); }
& .fl-plan:has(.fl-plan-go:focus-visible) { outline: 2px solid var(--uk-color-ink); outline-offset: 3px; }
& .fl-plan-go:focus-visible { outline: none; }
@media (max-width: 900px) {
  & .fl-subs { grid-template-columns: minmax(0, 1fr); }
  & .fl-subs-photo { max-width: 220px; }
}
@media (prefers-reduced-motion: no-preference) {
  & .fl-plan { transition: box-shadow .2s ease, transform .2s ease; }
  & .fl-plan:hover { transform: translateY(-3px); }
}
`;

type Props = {
  t: Translate; product?: ProductData | null; products?: ProductList | null; image?: ImageData | null;
  eyebrow?: string; heading?: string; text?: string; button_label?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

const TONES: Record<string, string> = { blush: 'var(--uk-color-muted-bg)', page: '', peony: 'var(--uk-color-accent-soft)' };
const SLOT = '[[price]]'; // where the sentence puts the price, drawn bold
// "{price} a delivery" with the price bold, wherever the store's words put it (the price alone without words).
function priced(text: string, price: string) {
  if (!text.includes(SLOT)) return <strong>{price}</strong>;
  const [before, after] = text.split(SLOT);
  return <>{before}<strong>{price}</strong>{after}</>;
}

// How often a plan comes: its delivery schedule when it differs from its billing, else its billing.
function every(plan: SubscriptionPlan, t: Translate): string {
  const s = plan.delivery ?? { interval: plan.interval, interval_count: plan.interval_count };
  const count = s.interval_count;
  if (s.interval === 'daily') return t('plans.every_day', { count });
  if (s.interval === 'weekly') return t('plans.every_week', { count });
  if (s.interval === 'yearly') return t('plans.every_year', { count });
  return t('plans.every_month', { count });
}

export default function SubscriptionPlans(p: Props) {
  const { t } = p;
  const plansOf = (x: ProductData | null | undefined) => (x?.purchase?.subscription && Array.isArray(x.purchase.subscription.plans) ? x.purchase.subscription.plans.filter((y) => y && y.price) : []);
  const picked = p.product && typeof p.product === 'object' ? p.product : null;
  // a picked product without plans (or the editor's sample for an empty field) gives way to the first one with plans
  const item = (picked && plansOf(picked).length ? picked : null) ?? (Array.isArray(p.products?.items) ? p.products!.items.find((x) => x && plansOf(x).length > 0) : null) ?? null;
  const plans = plansOf(item);
  if (!item || !plans.length) return null;
  const best = Math.max(0, ...plans.map((x) => (typeof x.savings === 'number' ? x.savings : 0)));
  const photo = p.image && typeof p.image === 'object' && p.image.url ? p.image : item.image;
  const toneKey = p.tone ?? 'peony';
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', background: TONES[toneKey] || undefined, ...sectionColours(p) }}>
      <div className="uk-container uk-container--wide">
        <div className="fl-subs">
          <div className="fl-subs-words">
            {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
            {p.heading ? <h2 className="uk-heading">{p.heading}</h2> : null}
            {p.text ? <p className="fl-subs-text">{p.text}</p> : null}
            {photo ? <div className="fl-subs-photo"><Image image={photo} alt="" sizes="(max-width: 900px) 220px, 300px" /></div> : null}
          </div>
          <div style={{ display: 'grid', gap: 'var(--uk-space-5)', justifyItems: 'start' }}>
            <ul className="fl-plans" style={{ width: '100%' }}>
              {plans.map((plan) => (
                <li key={plan.id} className={best && plan.savings === best ? 'fl-plan fl-plan--best' : 'fl-plan'}>
                  {plan.savings ? <span className="fl-plan-save">{t('product.save', { percent: plan.savings })}</span> : null}
                  <h3 className="fl-plan-name">{plan.name}</h3>
                  {every(plan, t).trim().toLowerCase() === plan.name.trim().toLowerCase() ? null : <p className="fl-plan-every">{every(plan, t)}</p>}
                  <p className="fl-plan-price">{priced(t('plans.per_delivery', { price: SLOT }), plan.price.formatted)}</p>
                  {typeof plan.limit === 'number' ? <p className="fl-plan-note">{t('plans.deliveries', { count: plan.limit })}</p> : null}
                  {plan.description ? <p className="fl-plan-note">{plan.description}</p> : null}
                  <a className="fl-plan-go" href={item.url} aria-label={t('plans.choose_named', { name: plan.name }) || undefined}>{t('plans.choose')}</a>
                </li>
              ))}
            </ul>
            {p.button_label ? <a className="uk-button uk-button--secondary" href={item.url}>{p.button_label}</a> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
