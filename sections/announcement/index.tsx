import { Notice } from '@useyampi/store-components/topbar'
import type { Store } from '@useyampi/storefront-core/model'
import type { Props } from '../../src/shared'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter(Boolean).join(' · ')
}

export default function Announcement({ settings, store }: Props) {
  const text = settings.text || payment(store)
  if (!text) return null
  return <Notice notice={{ text, link: settings.link, background: settings.background, color: settings.color, onlyHome: settings.only_home }} storeUrl={store.base_url} />
}
