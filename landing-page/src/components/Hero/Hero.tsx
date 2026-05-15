import { useSiteContent } from '../../context/ContentContext'
import { FadeIn } from '../ui/FadeIn'
import { LeadForm } from './LeadForm'

export function Hero() {
  const { heroContent } = useSiteContent()
  const { badge, headline, subheadline, background, stats } = heroContent

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0">
        {background.type === 'video' ? (
          <video
            className="size-full object-cover opacity-50"
            autoPlay
            muted
            loop
            playsInline
            poster={background.posterSrc}
          >
            <source src={background.videoSrc} type="video/mp4" />
          </video>
        ) : (
          <img
            src={background.imageSrc}
            alt={background.alt}
            className="size-full object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900/45 via-brand-900/35 to-brand-900/50" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <FadeIn>
              <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-brand-100 ring-1 ring-white/20">
                {badge}
              </span>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
                {headline}
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100">
                {subheadline}
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <ul className="mt-8 flex flex-wrap gap-6 sm:gap-10">
                {stats.map((stat) => (
                  <li key={stat.label}>
                    <p className="text-2xl font-bold text-accent-400 sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-sm text-brand-200">{stat.label}</p>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <LeadForm />
        </div>
      </div>
    </section>
  )
}
