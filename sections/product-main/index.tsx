import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import type { Props } from '../../src/shared'

export const PHOTO_SIZES = '(min-width: 900px) 46vw, 100vw'
export const THUMB = { width: 72, height: 90 }
export const TILE = { width: 640, height: 800 }
const LABELS = { add: 'Adicionar à sacola' }
export const KIT_LABELS = { add: 'Adicionar kit à sacola' }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const gallery = (model.settings.product_gallery as string) ?? 'side'
  const label = settings.info_layout !== 'panels'
  const specifications = settings.show_specifications ? product.specifications : null
  const panels = [
    product.description && { id: 'descricao', title: 'Descrição', body: <Prose html={product.description} /> },
    specifications && { id: 'detalhes', title: 'Detalhes', body: <Specs html={specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: 'Entrega e trocas',
      body: (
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
      ),
    },
  ].filter((panel): panel is { id: string; title: string; body: ReactNode } => Boolean(panel))

  return (
    <div className="page product-page" data-gallery={gallery} data-tiers={settings.tiers_style} data-kits={settings.kits_style} style={{ '--photo-ratio': settings.photo_ratio } as CSSProperties}>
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
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={gallery === 'grid' ? TILE : THUMB}
        labels={{
          add: settings.add_label || LABELS.add,
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { ...KIT_LABELS, eyebrow: settings.kits_title } : KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {label ? (
          <>
            {product.description && (
              <div className="info-description">
                <Prose html={product.description} />
              </div>
            )}
            {specifications && (
              <section className="care-label" aria-labelledby="ficha-tecnica">
                <h2 id="ficha-tecnica" className="care-label-title">
                  Ficha técnica
                </h2>
                <Specs html={specifications} />
              </section>
            )}
            {panels
              .filter((panel) => panel.id === 'entrega')
              .map((panel) => (
                <Accordion key={panel.id} title={panel.title}>
                  {panel.body}
                </Accordion>
              ))}
          </>
        ) : model.settings.product_info === 'tabs' && panels.length > 1 ? (
          <div className="info-tabs">
            {panels.map((panel, index) => (
              <Fragment key={panel.id}>
                <input type="radio" name="informacoes" id={`info-${panel.id}`} defaultChecked={index === 0} />
                <label htmlFor={`info-${panel.id}`}>{panel.title}</label>
              </Fragment>
            ))}
            {panels.map((panel) => (
              <div key={panel.id} className="info-panel">
                {panel.body}
              </div>
            ))}
          </div>
        ) : (
          panels.map((panel) => (
            <Accordion key={panel.id} title={panel.title} open={panel.id === 'descricao' && settings.description_open}>
              {panel.body}
            </Accordion>
          ))
        )}
      </ProductView>
    </div>
  )
}
