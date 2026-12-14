import { CartButton } from '@useyampi/store-components/cart'
import { CloseIcon, MenuIcon, SearchIcon } from '@useyampi/store-components/icons'
import { SearchBox } from '@useyampi/store-components/search'
import { lines, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const LABELS = { open: 'Abrir menu', close: 'Fechar menu', menu: 'Menu', search: 'Buscar', closeSearch: 'Fechar busca', all: 'Ver tudo', service: 'Atendimento' }
const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const promotions = settings.promotions ? store.promotions : []
  const globals = model.settings

  return (
    <header
      className="header"
      data-layout={globals.header_layout}
      data-panel={globals.menu_panel}
      data-actions={globals.header_actions}
      data-sticky={globals.header_sticky ? '' : undefined}
      data-transparent={globals.header_transparent ? '' : undefined}
      data-border={settings.border || undefined}
    >
      <div className="header-bar">
        <button className="header-button menu-open" popoverTarget="menu" aria-label={LABELS.open}>
          <MenuIcon />
          <span className="header-word">{LABELS.menu}</span>
        </button>

        <Link href="/" className="logo">
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="320px" loading="eager" /> : <span className="logo-text">{store.name}</span>}
        </Link>

        <nav id="menu" popover="auto" className="menu" aria-label={LABELS.menu}>
          <div className="menu-head">
            <p className="eyebrow">{LABELS.menu}</p>
            <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label={LABELS.close}>
              <CloseIcon />
            </button>
          </div>
          <ul className="menu-list">
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
                {category.children?.data.length ? (
                  <ul className="menu-sub">
                    <li className="menu-all">
                      <Link href={`/categoria/${category.slug}`}>{LABELS.all}</Link>
                    </li>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <Link href={`/promocao/${promotion.slug}`} className="menu-sale">
                  {promotion.name}
                </Link>
              </li>
            ))}
          </ul>
          {settings.pages && store.pages.length > 0 && (
            <ul className="menu-pages" aria-label={LABELS.service}>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </nav>

        <div className="header-actions">
          <button className="header-button search-open" popoverTarget="busca" aria-label={LABELS.search}>
            <SearchIcon />
            <span className="header-word">{LABELS.search}</span>
          </button>
          <CartButton labels={CART_LABELS} />
        </div>
      </div>

      <div id="busca" popover="auto" className="search-panel">
        <div className="search-panel-inner">
          {settings.search_title && <p className="search-title">{settings.search_title}</p>}
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={lines(settings.search_terms)}
            panel="busca"
            labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_top_title && { top: settings.search_top_title }) }}
          />
          <button className="icon-button search-close" popoverTarget="busca" popoverTargetAction="hide" aria-label={LABELS.closeSearch}>
            <CloseIcon />
          </button>
        </div>
      </div>
    </header>
  )
}
