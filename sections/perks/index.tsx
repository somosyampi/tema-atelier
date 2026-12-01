import type { CSSProperties } from 'react'
import { ICONS } from '../../src/icons'
import { tokens, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null
  const style = tokens({ '--block-bg': settings.background, '--block-ink': settings.color, '--perk-icon': settings.icon_color })

  return (
    <section className="perks" data-layout={settings.layout} data-tinted={settings.background ? '' : undefined} style={style as CSSProperties}>
      <ul>
        {items.map((item, index) => {
          const shape = settings.icons ? ICONS[item.icon ?? ''] : undefined
          return (
            <li key={index}>
              {shape && (
                <svg className="perk-icon" viewBox={shape.viewBox} fill="currentColor" aria-hidden="true">
                  {shape.paths.map(({ d, evenodd }) => (
                    <path key={d} d={d} fillRule={evenodd ? 'evenodd' : undefined} clipRule={evenodd ? 'evenodd' : undefined} />
                  ))}
                </svg>
              )}
              <p>
                {item.title && <strong>{item.title}</strong>}
                {item.text && <span>{item.text}</span>}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
