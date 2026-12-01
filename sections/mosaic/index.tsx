import { Action, Art, Lines, bannersOf, type Props } from '../../src/shared'

const SIZES = ['(min-width: 900px) 48vw, 66vw', '(min-width: 900px) 24vw, 46vw', '(min-width: 900px) 16vw, 46vw', '(min-width: 900px) 32vw, 46vw', '(min-width: 900px) 48vw, 46vw']

export default function Mosaic({ settings, store, preview }: Props) {
  const banners = bannersOf(settings, preview, 4)
  if (!banners.length) return null

  return (
    <section className="mosaic" data-layout={settings.layout} data-count={banners.length}>
      <div className="mosaic-copy">
        {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
        {settings.title && (
          <h2>
            <Lines text={settings.title} />
          </h2>
        )}
        {settings.text && <p className="mosaic-lede">{settings.text}</p>}
        <Action settings={settings} storeUrl={store.base_url} ghost />
      </div>
      {banners.map((banner, index) => (
        <figure key={banner.id} className="mosaic-tile">
          <Art banner={banner} storeUrl={store.base_url} sizes={SIZES[index]} />
          {settings.captions && banner.name && <figcaption>{banner.name}</figcaption>}
        </figure>
      ))}
    </section>
  )
}
