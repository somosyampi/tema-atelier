import type { CSSProperties } from 'react'
import { Art, Head, bannersOf, type Props } from '../../src/shared'

const SIZES: Record<string, string> = { s: '(min-width: 900px) 24vw, 70vw', m: '(min-width: 900px) 34vw, 80vw', l: '(min-width: 900px) 56vw, 88vw' }

export default function Carousel({ settings, store, preview }: Props) {
  const banners = bannersOf(settings, preview, 4)
  if (!banners.length) return null

  return (
    <section className="carousel" data-width={settings.width} style={{ '--ratio': settings.ratio } as CSSProperties}>
      <Head kicker={settings.kicker} title={settings.title} />
      <ul className="carousel-track" role="region" aria-label={settings.title || 'Carrossel de imagens'} tabIndex={0}>
        {banners.map((banner, index) => (
          <li key={banner.id}>
            <figure>
              <Art banner={banner} storeUrl={store.base_url} sizes={SIZES[settings.width] ?? SIZES.m} />
              {settings.captions && (
                <figcaption>
                  <span className="carousel-index">{String(index + 1).padStart(2, '0')}</span> {banner.name}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
