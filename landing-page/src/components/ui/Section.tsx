import type { ReactNode } from 'react'
import { FadeIn } from './FadeIn'

type SectionProps = {
  id?: string
  label?: string
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
  dark?: boolean
}

export function Section({
  id,
  label,
  title,
  subtitle,
  children,
  className = '',
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${dark ? 'bg-brand-900 text-white' : ''} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-12 text-center md:mb-16">
          {label && (
            <p
              className={`mb-3 text-sm font-semibold tracking-wide uppercase ${
                dark ? 'text-brand-300' : 'text-brand-600'
              }`}
            >
              {label}
            </p>
          )}
          <h2
            className={`text-3xl font-bold tracking-tight md:text-4xl ${
              dark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`mx-auto mt-4 max-w-2xl text-lg leading-relaxed ${
                dark ? 'text-brand-100' : 'text-slate-600'
              }`}
            >
              {subtitle}
            </p>
          )}
        </FadeIn>
        {children}
      </div>
    </section>
  )
}
