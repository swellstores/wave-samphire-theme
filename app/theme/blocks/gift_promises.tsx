import { Icon } from 'ui-kit';

// A product section's block: the merchant's promises (hand delivery, a free card), each with an icon. Only what the
// merchant writes; nothing without any.
export const schema = {
  label: 'Promises',
  icon: 'list',
  fields: [
    {
      id: 'points', type: 'list', label: 'Promises', help: 'List only what you offer.', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'gift', 'leaf', 'heart', 'clock', 'check'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
  ],
} as const;

type Props = { points?: { icon?: string; text?: string }[] };

const ICONS = ['truck', 'gift', 'leaf', 'heart', 'clock', 'check'];

export default function GiftPromises({ points }: Props) {
  const list = (Array.isArray(points) ? points : []).filter((x) => x && x.text);
  if (!list.length) return null;
  return (
    <ul className="fl-points">
      {list.map((pt, i) => <li key={i}><Icon name={(ICONS.includes(pt.icon ?? '') ? pt.icon : 'check') as 'check'} size={18} />{pt.text}</li>)}
    </ul>
  );
}
