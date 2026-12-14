import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Grid, cardOptions } from '../../src/card'
import { Art, Lines, bannersOf, tokens, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function CollectionSplit({ settings, store, model, preview }: Props) {
  const [banner] = bannersOf(settings, preview)
  const collection = settings.collection as CollectionValue | null
  const href = settings.cta_link ? toRoute(settings.cta_link, store.base_url) : collection ? `/colecao/${collection.slug}` : '/'
  const products = settings.show_products ? (collection?.products ?? []).slice(0, 3) : []
  const style = tokens({ '--block-bg': settings.background, '--block-ink': settings.color })
  if (!banner && !settings.title && !settings.text && !products.length) return null

  return (
    <section className="split" data-flip={settings.flip || undefined} data-ratio={settings.ratio} style={style as CSSProperties}>
      {banner && (
        <div className="split-media">
          <Art banner={banner} storeUrl={store.base_url} sizes={settings.ratio === 'wide' ? '(min-width: 900px) 58vw, 100vw' : '(min-width: 900px) 50vw, 100vw'} />
        </div>
      )}
      <div className="split-copy">
        {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
        {settings.title && (
          <h2>
            <Lines text={settings.title} />
          </h2>
        )}
        {settings.text && <p className="split-lede">{settings.text}</p>}
        {products.length > 0 && <Grid products={products} options={{ ...cardOptions(model.settings), quickBuy: false, style: 'minimal' }} sizes="(min-width: 900px) 11vw, 30vw" className="grid split-grid" />}
        {settings.cta_label && (
          <Link href={href} className="button">
            {settings.cta_label}
          </Link>
        )}
      </div>
    </section>
  )
}
