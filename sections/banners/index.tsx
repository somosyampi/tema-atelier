import { Art, Head, bannersOf, type Props } from '../../src/shared'

const SIZES: Record<string, string> = { 1: '100vw', 2: '(min-width: 700px) 50vw, 100vw', 3: '(min-width: 700px) 34vw, 100vw' }

export default function Banners({ settings, store, preview }: Props) {
  const banners = bannersOf(settings, preview, 2)
  if (!banners.length) return null

  return (
    <section className="banners" data-count={banners.length} data-layout={settings.layout} data-flip={settings.flip || undefined} data-gap={settings.gap} data-full={settings.full || undefined}>
      <Head kicker={settings.kicker} title={settings.title} />
      <div className="banners-grid">
        {banners.map((banner, index) => (
          <figure key={banner.id} className="banner-tile">
            <Art banner={banner} storeUrl={store.base_url} sizes={settings.layout === 'mosaic' && index === 0 ? '(min-width: 700px) 66vw, 100vw' : SIZES[banners.length]} wide={banners.length === 1} />
            {settings.captions && banner.name && <figcaption>{banner.name}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  )
}
