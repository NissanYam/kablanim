import { useSiteContent } from '../../context/ContentContext'

export function Header() {
  const { siteMeta, navContent } = useSiteContent()

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-900/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="text-xl font-bold text-white">
          {siteMeta.brandName}
        </a>
        <a
          href={navContent.ctaHref}
          className="rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-brand-900 transition hover:bg-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
        >
          {navContent.ctaLabel}
        </a>
      </div>
    </header>
  )
}
