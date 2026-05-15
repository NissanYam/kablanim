import { useSiteContent } from '../../context/ContentContext'
import { FadeIn } from '../ui/FadeIn'
import { Section } from '../ui/Section'

export function Process() {
  const { processContent } = useSiteContent()
  const { sectionLabel, title, subtitle, steps } = processContent

  return (
    <Section
      id="process"
      label={sectionLabel}
      title={title}
      subtitle={subtitle}
      dark
    >
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <FadeIn key={step.id} delay={index * 0.1}>
            <li className="relative flex flex-col items-center text-center md:items-start md:text-start">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-accent-500 text-2xl font-extrabold text-brand-900 shadow-lg">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-100">
                {step.description}
              </p>
            </li>
          </FadeIn>
        ))}
      </ol>
    </Section>
  )
}
