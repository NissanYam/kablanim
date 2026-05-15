import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import { FadeIn } from '../ui/FadeIn'
import { Section } from '../ui/Section'

export function FAQ() {
  const { faqContent } = useSiteContent()
  const { sectionLabel, title, subtitle, items } = faqContent
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)

  return (
    <Section id="faq" label={sectionLabel} title={title} subtitle={subtitle}>
      <div className="mx-auto max-w-3xl space-y-3">
        {items.map((item, index) => {
          const isOpen = openId === item.id

          return (
            <FadeIn key={item.id} delay={index * 0.06}>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition hover:bg-slate-50"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-slate-900">{item.question}</span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-brand-600 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          )
        })}
      </div>
    </Section>
  )
}
