import type { AnchorHTMLAttributes } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string | URL; prefetch?: boolean | null; replace?: boolean; scroll?: boolean }

// ponytail: o pacote ainda escreve as rotas antigas (/produto/x); aqui viram as da vitrine (/x/p), até ele receber as rotas do núcleo.
const route = (href: string) =>
  href
    .replace(/^\/produto\/([^/?#]+)/, '/$1/p')
    .replace(/^\/colecao\/([^/?#]+)/, '/$1/l')
    .replace(/^\/promocao\//, '/promocoes/')
    .replace(/^\/categoria\//, '/')

export default function Link({ href, prefetch, replace, scroll, ...rest }: Props) {
  return <a href={route(String(href))} {...rest} />
}
