import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE, Head, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const EXAMPLES = ['Bolsas', 'Sapatos', 'Acessórios', 'Alfaiataria'].map((name, index) => ({ id: -index - 1, name, href: '/', cover: EXAMPLE_IMAGE }))

function tiles(store: Store, items: { category: CategoryValue | null; image: { url: string } | null }[]) {
  const covers = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category.category_cover]))
  return items.flatMap(({ category, image }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ id: category.id, name: category.name, href: `/categoria/${category.slug}`, cover: cover ? https(cover) : null }]
  })
}

export default function Categories({ settings, store, preview }: Props) {
  const found = tiles(store, settings.items)
  const categories = found.length || !preview ? found : EXAMPLES
  if (!categories.length) return null
  const index = settings.layout === 'index'
  const sizes = index
    ? '(min-width: 900px) 22vw, 30vw'
    : settings.layout === 'carousel'
      ? '(min-width: 1200px) 21vw, (min-width: 700px) 27vw, 62vw'
      : `(min-width: 900px) ${Math.round(92 / settings.columns)}vw, 46vw`

  return (
    <section className="categories" data-layout={settings.layout} style={{ '--columns': settings.columns, '--ratio': settings.ratio } as CSSProperties}>
      <Head kicker={settings.kicker} title={settings.title} />
      <ol>
        {categories.map((category, position) => (
          <li key={category.id}>
            <Link href={category.href}>
              <span className="category-cover">{category.cover && <Image src={category.cover} alt="" fill sizes={sizes} />}</span>
              {index && <span className="category-number">{String(position + 1).padStart(2, '0')}</span>}
              <span className="category-name">{category.name}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
