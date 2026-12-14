import type { ProductList, SiteInfo, Translate } from 'ui-kit';
import { pricesHiddenFor, SellList } from 'ui-kit';

// A product section's block: "Make it extra special", products that go with the gift (its up-sells by default), each
// with one-click add and a reviews app's stars (with the Star rating theme setting on).
export const schema = {
  label: 'Make it extra special',
  icon: 'grid',
  fields: [
    { id: 'products', type: 'product_list', label: 'Products', help: 'Shows the product\'s up-sells.', max: 4, default: { from: 'up_sells', limit: 3 } },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; products?: ProductList | null };

export default function UpgradePicks({ t, site, products }: Props) {
  if (!products?.items?.length) return null;
  const hidden = pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page });
  return (
    <div>
      {t('gifting.upgrade') ? <h2 className="fl-sub">{t('gifting.upgrade')}</h2> : null}
      <SellList list={products} pricesHidden={hidden} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out'), rating: site?.theme_settings?.card_rating !== false ? (average, count) => t('product.rated', { average, count }) : undefined }} />
    </div>
  );
}
