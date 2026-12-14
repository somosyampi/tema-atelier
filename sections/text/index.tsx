import { RichText } from '@useyampi/store-components/rich-text'
import type { CSSProperties } from 'react'
import { Action, Lines, tokens, type Props } from '../../src/shared'

export default function Text({ settings, store }: Props) {
  const style = tokens({ '--block-bg': settings.background, '--block-ink': settings.color })

  return (
    <section className="text-block" data-align={settings.align} data-width={settings.width} data-tinted={settings.background ? '' : undefined} style={style as CSSProperties}>
      {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
      {settings.title && (
        <h2>
          <Lines text={settings.title} />
        </h2>
      )}
      <RichText value={settings.text} />
      <Action settings={settings} storeUrl={store.base_url} ghost />
    </section>
  )
}
