import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })
export const bannersOf = (settings: Settings, preview: boolean, examples = 1): Banner[] =>
  settings.banners.length || !preview ? settings.banners : Array.from({ length: examples }, (_, index) => exampleBanner(-1 - index))

export function Hint({ children }: { children: ReactNode }) {
  return <p className="placeholder-hint">{children}</p>
}

export const lines = (text: string | null) =>
  (text ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
export const cta = (settings: Settings) => (settings.cta_label ? { label: settings.cta_label as string, link: (settings.cta_link as string | null) ?? '/' } : null)

// Cor vazia no editor fica de fora: vale a do tema.
export const tokens = (values: Record<string, unknown>) => Object.fromEntries(Object.entries(values).filter(([, value]) => value !== null && value !== undefined && value !== '')) as CSSProperties

export function Lines({ text }: { text: string | null }) {
  return lines(text).map((line, index) => <span key={index}>{line}</span>)
}

export function Action({ settings, storeUrl, ghost = false }: { settings: Settings; storeUrl: string; ghost?: boolean }) {
  const action = cta(settings)
  if (!action) return null
  return (
    <Link href={toRoute(action.link, storeUrl)} className={ghost ? 'button button-ghost' : 'button'}>
      {action.label}
    </Link>
  )
}

export function Head({ kicker, title, children }: { kicker?: string | null; title?: string | null; children?: ReactNode }) {
  if (!kicker && !title && !children) return null
  return (
    <header className="section-head">
      <div>
        {kicker && <p className="eyebrow">{kicker}</p>}
        {title && (
          <h2>
            <Lines text={title} />
          </h2>
        )}
      </div>
      {children}
    </header>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 760 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; storeUrl: string; sizes: string; priority?: boolean; className?: string; wide?: boolean; linked?: boolean }

export function Art({ banner, storeUrl, sizes, priority = false, className, wide = false, linked = true }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', wide ? WIDE : PORTRAIT) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return linked && banner.link ? (
    <Link href={toRoute(banner.link, storeUrl)} className="art-link">
      {picture}
    </Link>
  ) : (
    picture
  )
}
