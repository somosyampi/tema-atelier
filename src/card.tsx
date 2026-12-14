import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Values } from '@useyampi/storefront-core/theme'
import Image from './shims/image'
import Link from './shims/link'

export const CARD_LABELS = { add: 'Adicionar {name} à sacola' }
export const CARD_SIZES = '(min-width: 1200px) 22vw, (min-width: 700px) 30vw, 46vw'

export type CardOptions = { quickBuy: boolean; hover: boolean; style: string }
export const cardOptions = (settings: Values): CardOptions => ({
  quickBuy: settings.quick_buy !== false,
  hover: settings.card_hover_image !== false,
  style: (settings.card_style as string) ?? 'minimal',
})

type CardProps = { product: CardProduct; options: CardOptions; sizes?: string; eager?: boolean; priority?: boolean; className?: string }

export function Card({ product, options, sizes = CARD_SIZES, eager = false, priority = false, className = 'card' }: CardProps) {
  const prices = product.prices.data
  const [first, second] = product.images.data
  const quick = options.quickBuy ? quickBuySku(product) : null
  const off = prices.has_promotion && prices.percent_discount >= 1 ? Math.round(prices.percent_discount) : 0

  return (
    <li className={className}>
      <Link href={`/produto/${product.slug}`} className="card-link">
        <span className="card-media" data-alt={options.hover && second ? '' : undefined}>
          {first && <Image src={first.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />}
          {options.hover && second && <Image className="card-alt" src={second.url} alt="" fill sizes={sizes} loading="lazy" />}
          {off > 0 && <span className="card-tag">−{off}%</span>}
          <Flags flags={product.flags?.data} />
        </span>
        <span className="card-name">{product.name}</span>
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
      </Link>
      <Price prices={prices} />
      {quick && <QuickBuy skuId={quick} name={product.name} labels={CARD_LABELS} />}
    </li>
  )
}

export function Example({ count = 4 }: { count?: number }) {
  return (
    <ul className="grid">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-media">
            <img className="example" src="/_yampi/tema/placeholder.svg" alt="" />
          </span>
          <span className="card-name">Produto da coleção</span>
        </li>
      ))}
    </ul>
  )
}

export function Products({ products, layout, columns, options }: { products: CardProduct[]; layout: string; columns: number; options: CardOptions }) {
  const sizes = layout === 'rail' ? '(min-width: 900px) 26vw, 72vw' : `(min-width: 1200px) ${Math.round(92 / columns)}vw, (min-width: 700px) ${Math.round(92 / Math.min(columns, 3))}vw, 46vw`
  return (
    <Grid
      products={products}
      options={options}
      sizes={sizes}
      big={layout === 'spotlight' ? (index) => index === 0 : undefined}
      bigSizes="(min-width: 900px) 46vw, 92vw"
      className={layout === 'rail' ? 'grid rail' : 'grid'}
    />
  )
}

type GridProps = { products: CardProduct[]; options: CardOptions; sizes?: string; eager?: number; big?: (index: number) => boolean; bigSizes?: string; className?: string }

export function Grid({ products, options, sizes = CARD_SIZES, eager = 0, big, bigSizes = sizes, className = 'grid' }: GridProps) {
  return (
    <ul className={className} data-card={options.style}>
      {products.map((product, index) => {
        const large = big?.(index) ?? false
        return (
          <Card
            key={product.id}
            product={product}
            options={options}
            sizes={large ? bigSizes : sizes}
            eager={index < eager}
            priority={index < Math.min(eager, 2)}
            className={large ? 'card card-big' : 'card'}
          />
        )
      })}
    </ul>
  )
}
