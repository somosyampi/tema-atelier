import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CSSProperties } from 'react'
import { Action, Art, Hint, Lines, bannersOf, tokens, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Piece = { product: CardProduct; x: number; y: number }

export default function Lookbook({ settings, store, preview }: Props) {
  const [banner] = bannersOf(settings, preview)
  const pieces = (settings.items as Settings[]).filter((item): item is Piece => Boolean(item.product))
  if (!banner) return null

  return (
    <section className="lookbook" data-flip={settings.flip || undefined} data-tinted={settings.background ? '' : undefined} style={tokens({ '--block-bg': settings.background }) as CSSProperties}>
      <div className="look-media">
        <Art banner={banner} storeUrl={store.base_url} sizes="(min-width: 900px) 58vw, 100vw" linked={false} className="frame" />
        {settings.dots && pieces.length > 0 && (
          <ol className="look-dots" aria-hidden="true">
            {pieces.map(({ product, x, y }, index) => (
              <li key={product.id} style={{ '--x': `${x}%`, '--y': `${y}%` } as CSSProperties}>
                <Link href={`/produto/${product.slug}`} tabIndex={-1}>
                  {index + 1}
                  <span className="look-tip">
                    {product.name} · {brl(product.prices.data.price)}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="look-copy">
        {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
        {settings.title && (
          <h2>
            <Lines text={settings.title} />
          </h2>
        )}
        {settings.text && <p className="look-lede">{settings.text}</p>}
        {pieces.length > 0 ? (
          <ol className="look-products">
            {pieces.map(({ product }, index) => (
              <li key={product.id}>
                <Link href={`/produto/${product.slug}`}>
                  <span className="look-thumb">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="96px" />}</span>
                  <span className="look-name">
                    <span className="look-number">{String(index + 1).padStart(2, '0')}</span>
                    {product.name}
                  </span>
                </Link>
                <Price prices={product.prices.data} />
              </li>
            ))}
          </ol>
        ) : (
          preview && <Hint>Escolha as peças da foto e a posição de cada marcador.</Hint>
        )}
        <Action settings={settings} storeUrl={store.base_url} ghost />
      </div>
    </section>
  )
}
