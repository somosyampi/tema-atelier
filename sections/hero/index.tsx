import { fill } from '@useyampi/store-components/lib/labels'
import { useId, type CSSProperties } from 'react'
import { Action, Art, Lines, bannersOf, tokens, type Props } from '../../src/shared'

const LABELS = { region: 'Destaques', slide: 'Ir para o banner {index} de {total}' }
const SIZES: Record<string, string> = { full: '100vw', framed: '(min-width: 900px) 94vw, 100vw', split: '(min-width: 900px) 56vw, 100vw' }

// O texto do botão sobre a imagem contrasta com a cor que o lojista escolheu para o texto.
const light = (hex: string) => {
  const [r, g, b] = (
    hex.length < 6
      ? hex
          .slice(1, 4)
          .split('')
          .map((c) => c + c)
      : hex.slice(1, 7).match(/../g)!
  ).map((pair) => parseInt(pair, 16))
  return 0.299 * r + 0.587 * g + 0.114 * b > 150
}

export default function Hero({ settings, store, preview }: Props) {
  const id = useId()
  const banners = bannersOf(settings, preview && !settings.title)
  const layout = banners.length ? settings.layout : 'type'
  const style = tokens({
    '--hero-ink': settings.text_color,
    '--hero-on': settings.text_color && (light(settings.text_color) ? '#111' : '#fff'),
    '--hero-bg': settings.background,
    '--hero-shade': `${settings.overlay ?? 25}%`,
  })
  const slides = banners.map((banner, index) => (
    <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={SIZES[layout] ?? '100vw'} priority={index === 0} wide={layout === 'full'} className="hero-art" />
  ))
  const text = settings.title ? (
    <div className="hero-text">
      {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
      <h2 className="hero-title">
        <Lines text={settings.title} />
      </h2>
      {settings.text && <p className="hero-lede">{settings.text}</p>}
      <Action settings={settings} storeUrl={store.base_url} />
    </div>
  ) : null
  if (!slides.length && !text) return null

  return (
    <section
      className="hero"
      data-layout={layout}
      data-height={settings.height}
      data-position={settings.position}
      data-size={settings.size}
      data-flip={settings.flip || undefined}
      style={style as CSSProperties}
    >
      {slides.length > 0 && (
        <div className="hero-media">
          {slides.length === 1 ? (
            slides[0]
          ) : (
            // ponytail: sem troca automática, que pede JavaScript; cada marcador é um link para o banner dele.
            <>
              <div className="hero-slides" role="region" aria-label={LABELS.region} tabIndex={0}>
                {slides.map((slide, index) => (
                  <div key={index} id={`${id}-${index}`}>
                    {slide}
                  </div>
                ))}
              </div>
              <nav className="hero-nav" aria-label={LABELS.region}>
                {slides.map((_, index) => (
                  <a key={index} href={`#${id}-${index}`} aria-label={fill(LABELS.slide, { index: index + 1, total: slides.length })}>
                    {String(index + 1).padStart(2, '0')}
                  </a>
                ))}
              </nav>
            </>
          )}
        </div>
      )}
      {text}
    </section>
  )
}
