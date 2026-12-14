import { RichText } from '@useyampi/store-components/rich-text'
import type { CSSProperties } from 'react'
import { Action, tokens, type Props } from '../../src/shared'

export default function Manifesto({ settings, store }: Props) {
  if (!settings.text.length) return null
  const style = tokens({ '--block-bg': settings.background, '--block-ink': settings.color, '--emphasis': settings.emphasis })

  return (
    <section className="manifesto" data-size={settings.size} data-align={settings.align} data-tinted={settings.background ? '' : undefined} style={style as CSSProperties}>
      {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
      <RichText value={settings.text} />
      {settings.signature && <p className="manifesto-sign">{settings.signature}</p>}
      <Action settings={settings} storeUrl={store.base_url} ghost />
    </section>
  )
}
