import { JsonLd } from '@useyampi/store-components/json-ld'
import type { RichText as Value } from '@useyampi/store-components/lib/rich-text'
import { RichText } from '@useyampi/store-components/rich-text'
import { Lines, type Props, type Settings } from '../../src/shared'

const plain = (value: Value) => value.map((block) => (block.type === 'paragraph' ? [block.children] : block.items).map((runs) => runs.map((run) => run.text).join('')).join(' ')).join('\n')

export default function Faq({ id, settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <section className="faq" data-layout={settings.layout}>
      <JsonLd
        data={{
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: plain(item.answer) } })),
        }}
      />
      <header className="faq-head">
        {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
        {settings.title && (
          <h2>
            <Lines text={settings.title} />
          </h2>
        )}
        {settings.text && <p className="faq-lede">{settings.text}</p>}
      </header>
      <div className="faq-list">
        {items.map((item, index) => (
          <details key={index} name={settings.single ? `faq-${id}` : undefined} open={settings.open_first && index === 0}>
            <summary>{item.question}</summary>
            <RichText value={item.answer} />
          </details>
        ))}
      </div>
    </section>
  )
}
