import { Rating } from '@yampi/store-components/rating'
import type { ReviewValue } from '@yampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Head, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

const EXAMPLES: ReviewValue[] = [1, 2, 3].map((id) => ({
  id: -id,
  rating: 5,
  name: 'Nome de quem comprou',
  message: 'O depoimento de quem comprou aparece aqui, com a nota que deu à peça.',
  created_at: { date: '' },
  product: null,
}))

export default function Testimonials({ settings, preview }: Props) {
  const reviews: ReviewValue[] = settings.reviews.length || !preview ? settings.reviews : EXAMPLES
  if (!reviews.length) return null

  return (
    <section className="testimonials" data-layout={settings.layout} style={{ '--visible': settings.visible } as CSSProperties}>
      <Head kicker={settings.kicker} title={settings.title} />
      <ul tabIndex={0} role="region" aria-label={settings.title || 'Depoimentos'}>
        {reviews.map((review) => (
          <li key={review.id} className="testimonial">
            <blockquote>{review.message}</blockquote>
            <p className="byline">
              <strong>{review.name}</strong>
              {review.product && <Link href={`/produto/${review.product.slug}`}>{review.product.name}</Link>}
            </p>
            <Rating value={review.rating} />
          </li>
        ))}
      </ul>
    </section>
  )
}
