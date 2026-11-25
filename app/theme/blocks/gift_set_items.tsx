import type { SectionContext, Translate } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: a gift set's items (a Swell bundle), how many of each, linked when sold on their own.
// Nothing for a product that isn't a bundle.
export const schema = { label: 'Bundle items', icon: 'package', fields: [] } as const;

type Props = { t: Translate; section?: SectionContext };

export default function GiftSetItems({ t, section }: Props) {
  const item = sectionProduct(section);
  if (!item || !Array.isArray(item.bundle) || !item.bundle.length || !t('product.bundle')) return null;
  return (
    <div>
      <h2 className="fl-sub">{t('product.bundle')}</h2>
      <ul className="fl-bundle">
        {item.bundle.map((b, i) => (
          <li key={i}>
            <span className="fl-bundle-qty">{`${b.quantity} ×`}</span>
            {b.url ? <a href={b.url}>{b.name}</a> : <span>{b.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
