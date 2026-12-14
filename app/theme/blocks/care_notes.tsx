import type { SectionContext, Translate } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: the product's care notes (the attributes named here, such as vase life) with a link to
// the care guide. Nothing without any.
export const schema = {
  label: 'Care notes',
  icon: 'list',
  fields: [
    { id: 'names', type: 'text', label: 'Attributes shown as care notes', help: 'Separate names with commas.', default: 'Care, Care instructions, Vase life' },
    { id: 'href', type: 'url', label: 'Care guide link', default: '/pages/care' },
  ],
} as const;

type Props = { t: Translate; section?: SectionContext; names?: string; href?: string };

export default function CareNotes({ t, section, names, href }: Props) {
  const item = sectionProduct(section);
  const wanted = (names ?? '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const care = (item && Array.isArray(item.attributes) ? item.attributes : []).filter((a) => a && Array.isArray(a.values) && a.values.length && wanted.includes(a.name.trim().toLowerCase()));
  if (!care.length) return null;
  return (
    <div className="fl-care">
      {t('gifting.care') ? <h2 className="fl-sub">{t('gifting.care')}</h2> : null}
      {care.map((a) => <p key={a.id}><strong>{`${a.name}: `}</strong>{a.values.join(', ')}</p>)}
      {href && t('gifting.more') ? <a className="uk-link" href={href}>{t('gifting.more')}</a> : null}
    </div>
  );
}
