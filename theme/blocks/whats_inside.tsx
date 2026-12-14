import type { SectionContext, Translate } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: what's inside, the product's attributes (stems, colors, size) with their values, leaving
// out the ones the care notes show. Nothing without any.
export const schema = {
  label: 'What\'s inside',
  icon: 'list',
  fields: [
    { id: 'leave_out', type: 'text', label: 'Attributes left out', help: 'Use the names of the care notes, separated by commas.', default: 'Care, Care instructions, Vase life' },
  ],
} as const;

type Props = { t: Translate; section?: SectionContext; leave_out?: string };

export default function WhatsInside({ t, section, leave_out }: Props) {
  const item = sectionProduct(section);
  const out = (leave_out ?? '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const inside = (item && Array.isArray(item.attributes) ? item.attributes : []).filter((a) => a && Array.isArray(a.values) && a.values.length && !out.includes(a.name.trim().toLowerCase()));
  if (!inside.length) return null;
  return (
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
  );
}
