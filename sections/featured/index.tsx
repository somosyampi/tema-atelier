import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import type { CSSProperties } from 'react'
import { Example, Products, cardOptions } from '../../src/card'
import { Head, Hint, cta, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Featured({ settings, store, model, preview }: Props) {
  const products = settings.products as CardProduct[]
  const action = cta(settings)
  const style = { '--columns': settings.columns } as CSSProperties
  if (!products.length && !preview) return null

  return (
    <section className="products" data-layout={products.length ? settings.layout : 'grid'} style={style}>
      <Head kicker={settings.kicker} title={settings.title}>
        {action && (
          <Link href={toRoute(action.link, store.base_url)} className="link">
            {action.label}
          </Link>
        )}
      </Head>
      {settings.text && <p className="products-lede">{settings.text}</p>}
      {products.length ? (
        <Products products={products} layout={settings.layout} columns={settings.columns} options={cardOptions(model.settings)} />
      ) : (
        <>
          <Example count={settings.columns} />
          <Hint>Escolha os produtos que entram no destaque.</Hint>
        </>
      )}
    </section>
  )
}
