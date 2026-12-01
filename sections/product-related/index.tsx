import type { CSSProperties } from 'react'
import { Products, cardOptions } from '../../src/card'
import { Head, Hint, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  if (!model.product.similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <section className="products" data-layout={settings.layout} style={{ '--columns': settings.columns } as CSSProperties}>
      <Head kicker={settings.kicker} title={settings.title} />
      <Products products={model.product.similars} layout={settings.layout} columns={settings.columns} options={cardOptions(model.settings)} />
    </section>
  )
}
