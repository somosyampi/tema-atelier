import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { CSSProperties } from 'react'
import type { Props } from '../../src/shared'
import Link from '../../src/shims/link'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', pinterest: 'Pinterest', youtube: 'YouTube', twitter: 'X' }
const LABELS = { categories: 'Categorias', service: 'Atendimento', contact: 'Contato', social: 'Redes', payments: 'Pagamento', whatsapp: 'WhatsApp' }

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

// O CSS não mede texto: o nome ocupa a largura do rodapé por uma estimativa da largura média das letras, que cresce em
// maiúsculas e muda com a largura da fonte.
const STRETCH: Record<string, number> = { '75%': 0.82, '100%': 1, '125%': 1.18 }
const wordmarkChars = (name: string, settings: Record<string, unknown>) =>
  (Math.max(name.length, 5) * (settings.heading_case === 'uppercase' ? 1.44 : 1) * (STRETCH[settings.heading_stretch as string] ?? 1)).toFixed(2)

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => {
    const url = company.social[`${network}_url`]
    return settings[network] && url ? [{ label, url }] : []
  })
  const whatsapp = settings.whatsapp ? company.whatsapp : null
  const phone = settings.phone ? company.phone : null
  const email = settings.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address.full_address].filter(Boolean).join(' · ')
  const statement = settings.statement || store.description

  return (
    <footer className="footer" data-layout={model.settings.footer_layout}>
      <div className="footer-top">
        <div className="footer-about">
          {settings.kicker && <p className="eyebrow">{settings.kicker}</p>}
          {statement && <p className="footer-statement">{statement}</p>}
        </div>

        {settings.categories && store.categories.length > 0 && (
          <nav aria-label={LABELS.categories}>
            <h2>{LABELS.categories}</h2>
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {settings.service && store.pages.length > 0 && (
          <nav aria-label={LABELS.service}>
            <h2>{LABELS.service}</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {(whatsapp || phone || email || profiles.length > 0) && (
          <div>
            <h2>{LABELS.contact}</h2>
            <ul>
              {whatsapp && (
                <li>
                  <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
                    {LABELS.whatsapp} {whatsapp.formated_number}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a href={profile.url} target="_blank" rel="noopener">
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {settings.wordmark && (
        <p className="footer-wordmark" aria-hidden="true" style={{ '--chars': wordmarkChars(store.name, model.settings) } as CSSProperties}>
          {store.name}
        </p>
      )}

      <div className="footer-bottom">
        <p className="footer-legal">
          © {new Date().getFullYear()} {store.name}
          {legal && ` · ${legal}`}
        </p>
        {settings.payments && store.payments.length > 0 && <Payments payments={store.payments} />}
      </div>
    </footer>
  )
}
