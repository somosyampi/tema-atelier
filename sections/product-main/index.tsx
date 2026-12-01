import { Accordion } from '@yampi/store-components/accordion'
import { Crumbs } from '@yampi/store-components/crumbs'
import { JsonLd } from '@yampi/store-components/json-ld'
import { KitOffer } from '@yampi/store-components/kit'
import { plain } from '@yampi/store-components/lib/format'
import { productSchema } from '@yampi/store-components/lib/schema'
import { ProductView } from '@yampi/store-components/product-view'
import { Prose } from '@yampi/store-components/prose'
import { Video } from '@yampi/store-components/video'
import type { CSSProperties } from 'react'
import type { Props } from '../../src/shared'

const PHOTO_SIZES = '(min-width: 900px) 46vw, 100vw'
const THUMB = { width: 72, height: 90 }
const LABELS = { add: 'Adicionar à sacola' }
const KIT_LABELS = { add: 'Adicionar kit à sacola' }

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model

  return (
    <div className="page product-page" data-gallery={settings.gallery} style={{ '--photo-ratio': settings.photo_ratio } as CSSProperties}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={product.tiers}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={store.cashbacks}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={{ add: settings.add_label || LABELS.add }}
      >
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {product.description && (
          <Accordion title="Descrição" open={settings.description_open}>
            <Prose html={product.description} />
          </Accordion>
        )}
        {settings.show_specifications && product.specifications && (
          <Accordion title="Detalhes">
            <Prose html={product.specifications} />
          </Accordion>
        )}
        {settings.show_shipping && (
          <Accordion title="Entrega e trocas">
            <div className="prose">
              {settings.shipping_text && <p>{settings.shipping_text}</p>}
              <ul>
                {store.pages.map((page) => (
                  <li key={page.slug}>
                    <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </Accordion>
        )}
      </ProductView>
    </div>
  )
}
