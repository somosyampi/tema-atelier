import type { CollectionValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Example, Products, cardOptions } from '../../src/card'
import { Head, Hint, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Shelf({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const style = { '--columns': settings.columns } as CSSProperties
  if (!collection?.products.length)
    return (
      preview && (
        <section className="products" data-layout="grid" style={style}>
          <Head kicker={settings.kicker} title={settings.title || 'Vitrine de coleção'} />
          <Example count={settings.columns} />
          <Hint>Escolha uma coleção para mostrar as peças dela.</Hint>
        </section>
      )
    )

  return (
    <section className="products" data-layout={settings.layout} style={style}>
      <Head kicker={settings.kicker} title={settings.title || collection.name}>
        {settings.link_label && (
          <Link href={`/colecao/${collection.slug}`} className="link">
            {settings.link_label}
          </Link>
        )}
      </Head>
      <Products products={collection.products.slice(0, settings.limit ?? 8)} layout={settings.layout} columns={settings.columns} options={cardOptions(model.settings)} />
    </section>
  )
}
