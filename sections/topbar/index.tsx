import { TopBar } from '@useyampi/store-components/topbar'
import type { Props } from '../../src/shared'

export default function Topbar({ settings, store }: Props) {
  return <TopBar whatsapp={settings.whatsapp ? store.company.whatsapp : null} phone={settings.phone ? store.company.phone : null} tracking={settings.tracking} storeUrl={store.base_url} />
}
