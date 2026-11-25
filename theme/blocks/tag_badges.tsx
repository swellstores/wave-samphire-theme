import type { SectionContext } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: badges for the product's tags the merchant names here (same-day, bestseller, new), at
// most three, in the theme's colors. Nothing for a product without those tags.
export const schema = {
  label: 'Badges',
  icon: 'tag',
  fields: [
    {
      id: 'badges', type: 'list', label: 'Badges from product tags', max: 4,
      item: [
        { id: 'tag', type: 'text', label: 'Tag' },
        { id: 'label', type: 'text', label: 'Badge' },
        { id: 'tone', type: 'select', label: 'Color', options: ['leaf', 'buttercup', 'peony', 'stem'], default: 'peony' },
      ],
      default: [{ tag: 'same-day', label: 'Same-day', tone: 'leaf' }, { tag: 'bestseller', label: 'Bestseller', tone: 'buttercup' }, { tag: 'new', label: 'New', tone: 'peony' }],
    },
  ],
} as const;

type Props = { section?: SectionContext; badges?: { tag?: string; label?: string; tone?: string }[] };

const TONES = ['leaf', 'buttercup', 'peony', 'stem'];

export default function TagBadges({ section, badges }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const tags = (Array.isArray(item.tags) ? item.tags : []).map((x) => String(x).trim().toLowerCase());
  const shown = (Array.isArray(badges) ? badges : []).filter((b) => b && b.tag && b.label && tags.includes(b.tag.trim().toLowerCase())).slice(0, 3);
  if (!shown.length) return null;
  return (
    <ul className="fl-tags">
      {shown.map((b, i) => <li key={i} className={`fl-badge fl-badge--${TONES.includes(b.tone ?? '') ? b.tone : 'peony'}`}>{b.label}</li>)}
    </ul>
  );
}
