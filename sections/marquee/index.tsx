import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CSSProperties } from 'react'
import { lines, tokens, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

// Repetidas, as frases enchem telas largas; com dois grupos iguais, a volta ao começo não dá salto.
const REPEAT = 4

export default function Marquee({ settings, store }: Props) {
  const items = lines(settings.items)
  if (!items.length) return null
  const style = tokens({ '--marquee-bg': settings.background, '--marquee-ink': settings.color, '--marquee-time': `${settings.speed ?? 40}s` })
  const group = (hidden: boolean, key: number) => (
    <span key={key} className="marquee-group" aria-hidden={hidden || undefined}>
      {Array.from({ length: REPEAT }, () => items)
        .flat()
        .map((item, index) => (
          <span key={index} className="marquee-item">
            {item}
            <span className="marquee-mark" aria-hidden="true">
              {settings.separator}
            </span>
          </span>
        ))}
    </span>
  )
  const track = (
    <span className="marquee-track">
      <span className="sr-only">{items.join(' · ')}</span>
      {group(true, 0)}
      {group(true, 1)}
    </span>
  )

  return (
    <section
      className="marquee"
      data-font={settings.font}
      data-size={settings.size}
      data-reverse={settings.reverse || undefined}
      data-lines={settings.lines || undefined}
      style={style as CSSProperties}
    >
      {settings.link ? <Link href={toRoute(settings.link, store.base_url)}>{track}</Link> : track}
      <label className="marquee-pause">
        <input type="checkbox" />
        <span className="sr-only">Pausar a faixa</span>
      </label>
    </section>
  )
}
