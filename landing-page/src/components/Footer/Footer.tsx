import { useSiteContent } from '../../context/ContentContext'

export function Footer() {
  const { footerContent } = useSiteContent()
  const { copyright, links, disclaimer } = footerContent

  return (
    <footer id="privacy" className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-sm">{copyright}</p>
          <nav aria-label="קישורי תחתית">
            <ul className="flex gap-6">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-300 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-6 text-center text-xs text-slate-500 sm:text-start">
          {disclaimer}
        </p>
      </div>
    </footer>
  )
}
