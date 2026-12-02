import { Crumbs } from '@yampi/store-components/crumbs'
import { FILTERS_ID, FILTERS_LABELS, Filters } from '@yampi/store-components/filters'
import { prose } from '@yampi/store-components/lib/format'
import { fill, plural } from '@yampi/store-components/lib/labels'
import { SORTS, listingHref, toggleFilter, type Facet, type ListingState, type Sort } from '@yampi/store-components/lib/routes'
import type { Category } from '@yampi/store-components/lib/types'
import type { ListingPage, Store } from '@yampi/storefront-core/model'
import type { Values } from '@yampi/storefront-core/theme'
import type { CSSProperties, ReactNode } from 'react'
import { Grid, cardOptions } from './card'
import type { Settings } from './shared'
import Link from './shims/link'

const SORT_KEYS: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const LABELS = {
  count_one: '{count} peça',
  count_other: '{count} peças',
  empty: 'Nenhuma peça encontrada.',
  sort: 'Ordenar',
  featured: 'Destaques',
  pagination: 'Paginação',
  previous: 'Anterior',
  next: 'Próxima',
  page: 'Página {page}',
  subcategories: 'Subcategorias',
  all: 'Tudo',
}
const FILTER_LABELS = { ...FILTERS_LABELS, results_one: 'Ver {count} peça', results_other: 'Ver {count} peças' }
const SIZES = '(min-width: 1200px) 22vw, (min-width: 700px) 30vw, 46vw'
const BIG_SIZES = '(min-width: 1200px) 44vw, (min-width: 700px) 60vw, 92vw'
// Uma peça grande a cada sete: com 24 por página, a grade de 2, 3 ou 4 colunas fecha sem buraco.
const big = (index: number) => index % 7 === 0

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function FilterBar({ facets, state, href }: { facets: Facet[]; state: ListingState; href: (next: ListingState) => string }) {
  const chosen = (group: Facet) => group.options.filter((option) => state.filters?.[group.param]?.includes(option.value)).length
  return (
    <nav className="filter-bar" aria-label={FILTER_LABELS.filters}>
      {facets.map((group) => (
        <details key={group.param + group.label} className="filter-drop" name="filtros-no-topo">
          <summary>
            {group.label}
            {chosen(group) > 0 && <span className="filters-count">{chosen(group)}</span>}
          </summary>
          <ul>
            {group.options.map((option) => (
              <li key={option.value}>
                <Link href={href(toggleFilter(state, group.param, option.value))} rel="nofollow" aria-current={state.filters?.[group.param]?.includes(option.value) ? 'true' : undefined}>
                  {option.color ? <span className="swatch" style={{ background: option.color }} /> : <span className="check" />}
                  {option.label}
                  {option.count !== undefined && <span className="note">{option.count}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
      {Object.values(state.filters ?? {}).flat().length > 0 && (
        <Link href={href({ sort_by: state.sort_by, page: 1 })} rel="nofollow" className="filters-clear">
          {FILTER_LABELS.clearFilters}
        </Link>
      )}
    </nav>
  )
}

export function pageList(page: number, pages: number) {
  if (pages <= 7) return Array.from({ length: pages }, (_, index) => index + 1)
  const near = [page - 1, page, page + 1].filter((value) => value > 1 && value < pages)
  return [1, ...(near[0] > 2 ? [0] : []), ...near, ...(near[near.length - 1] < pages - 1 ? [0] : []), pages]
}

type Props = { store: Store; listing: ListingPage; settings: Settings; globals: Values; empty?: string; children?: ReactNode }

export function ListingView({ store, listing, settings, globals, empty, children }: Props) {
  const { state, base, extra, total, pages, products, facets: all } = listing
  const href = (next: ListingState) => listingHref(base, next, extra)
  const facets =
    settings.show_filters === false
      ? []
      : all.filter(({ param }) => (settings.filter_brands || !param.startsWith('brand')) && (settings.filter_categories || !param.startsWith('categor')))
  const mode = (globals.listing_filters as string) ?? 'drawer'
  const filtering = Object.values(state.filters ?? {}).flat().length
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const sorts: [Sort | undefined, string][] = [[undefined, LABELS.featured], ...SORT_KEYS.filter((sort) => settings[`sort_${sort}`]).map((sort): [Sort, string] => [sort, SORTS[sort]])]
  const current = sorts.find(([sort]) => sort === state.sort_by) ?? sorts[0]
  const editorial = globals.listing_grid !== 'regular'
  const style = { '--columns': settings.columns, '--columns-mobile': settings.columns_mobile } as CSSProperties

  return (
    <div className="page listing" data-align={settings.title_align} data-filters={mode} data-layout={editorial ? 'editorial' : 'regular'} style={style}>
      <header className="listing-head">
        {settings.show_breadcrumbs && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={listing.title} siteUrl={listing.siteUrl} />}
        <h1>{listing.title}</h1>
        {settings.show_count && <p className="listing-count">{plural(LABELS.count_one, LABELS.count_other, total)}</p>}
      </header>

      {parent && siblings.length > 0 && (
        <nav aria-label={LABELS.subcategories} className="chips">
          <a href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
            {LABELS.all}
          </a>
          {siblings.map((child) => (
            <a key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
              {child.name}
            </a>
          ))}
        </nav>
      )}

      {(total > 0 || filtering > 0) && (
        <div className="toolbar">
          {facets.length > 0 && (
            <button className="filters-open" popoverTarget={FILTERS_ID}>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                <circle cx="16" cy="7" r="2" />
                <circle cx="10" cy="17" r="2" />
              </svg>
              {FILTER_LABELS.filter}
              {filtering > 0 && <span className="filters-count">{filtering}</span>}
            </button>
          )}
          {mode === 'top' && facets.length > 0 && <FilterBar facets={facets} state={state} href={href} />}
          {sorts.length > 1 && (
            <details className="sort">
              <summary>
                {LABELS.sort}: <span>{current[1]}</span>
              </summary>
              <nav aria-label={LABELS.sort}>
                {sorts.map(([sort, label]) => (
                  <Link key={label} href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined}>
                    {label}
                  </Link>
                ))}
              </nav>
            </details>
          )}
        </div>
      )}

      <div className="listing-body">
        <Filters
          facets={facets}
          state={state}
          base={base}
          extra={extra}
          total={total}
          open={settings.filters_open === 'all' ? undefined : Number(settings.filters_open)}
          exclusive={settings.filters_exclusive}
          labels={FILTER_LABELS}
        />

        <div className="listing-results">
          {products.length > 0 ? (
            <Grid products={products} options={cardOptions(globals)} sizes={SIZES} eager={4} big={editorial ? big : undefined} bigSizes={BIG_SIZES} />
          ) : (
            <p className="empty">{empty || LABELS.empty}</p>
          )}

          {pages > 1 && (
            <nav aria-label={LABELS.pagination} className="pagination">
              {state.page > 1 ? (
                <Link href={href({ ...state, page: state.page - 1 })} rel="prev" className="pagination-step">
                  {LABELS.previous}
                </Link>
              ) : (
                <span />
              )}
              <ol>
                {pageList(state.page, pages).map((page, index) => (
                  <li key={index}>
                    {page === 0 ? (
                      <span aria-hidden="true">…</span>
                    ) : (
                      <Link href={href({ ...state, page })} aria-label={fill(LABELS.page, { page })} aria-current={page === state.page ? 'page' : undefined}>
                        {page}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
              {state.page < pages ? (
                <Link href={href({ ...state, page: state.page + 1 })} rel="next" className="pagination-step">
                  {LABELS.next}
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </div>
      </div>

      {children}

      {settings.show_description && listing.description && state.page === 1 && <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(listing.description, 2) }} />}
    </div>
  )
}
