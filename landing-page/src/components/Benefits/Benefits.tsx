import { useSiteContent } from '../../context/ContentContext'
import { FadeIn } from '../ui/FadeIn'
import { Icon } from '../ui/Icon'
import { Section } from '../ui/Section'

export function Benefits() {
  const { benefitsContent } = useSiteContent()
  const { sectionLabel, title, subtitle, items } = benefitsContent

  return (
    <Section label={sectionLabel} title={title} subtitle={subtitle}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <FadeIn key={item.id} delay={index * 0.08}>
            <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-200 hover:shadow-md">
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon name={item.icon} className="size-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}
