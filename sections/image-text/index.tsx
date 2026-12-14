import { RichText } from '@useyampi/store-components/rich-text'
import type { CSSProperties } from 'react'
import { Action, Art, Lines, bannersOf, tokens, type Props } from '../../src/shared'

export default function ImageText({ settings, store, preview }: Props) {
  const banners = bannersOf(settings, preview)
  const pair = banners.length > 1
  const share = Number(settings.width) || 50
  const sizes = pair ? `(min-width: 900px) ${Math.round(share / 2)}vw, 46vw` : `(min-width: 900px) ${share}vw, 100vw`
  const style = tokens({ '--share': `${share}%`, '--block-bg': settings.background, '--block-ink': settings.color })

  return (
    <section className="image-text" data-flip={settings.flip || undefined} data-align={settings.align} data-tinted={settings.background ? '' : undefined} style={style as CSSProperties}>
      {banners.length > 0 && (
        <div className={pair ? 'image-text-media image-text-pair' : 'image-text-media'}>
          {banners.map((banner) => (
            <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={sizes} className="frame" />
          ))}
        </div>
      )}
      <div className="image-text-copy">
        {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
        {settings.title && (
          <h2>
            <Lines text={settings.title} />
          </h2>
        )}
        <RichText value={settings.text} />
        <Action settings={settings} storeUrl={store.base_url} ghost />
      </div>
    </section>
  )
}
