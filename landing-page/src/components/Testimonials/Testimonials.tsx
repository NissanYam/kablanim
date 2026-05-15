import { Star } from 'lucide-react'
import { useSiteContent } from '../../context/ContentContext'
import { FadeIn } from '../ui/FadeIn'
import { Section } from '../ui/Section'

export function Testimonials() {
  const { testimonialsContent } = useSiteContent()
  const { sectionLabel, title, subtitle, items } = testimonialsContent

  return (
    <Section
      id="testimonials"
      label={sectionLabel}
      title={title}
      subtitle={subtitle}
      className="bg-white"
    >
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <FadeIn key={item.id} delay={index * 0.1}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
              <div className="relative aspect-video overflow-hidden bg-slate-200">
                {item.mediaType === 'video' ? (
                  <video
                    className="size-full object-cover"
                    controls
                    playsInline
                    poster={item.posterSrc}
                    preload="metadata"
                  >
                    <source src={item.videoSrc} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={item.imageSrc}
                    alt={item.name}
                    className="size-full object-cover"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-accent-500 text-accent-500"
                      aria-hidden
                    />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <footer className="mt-4 border-t border-slate-200 pt-4">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </footer>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}
