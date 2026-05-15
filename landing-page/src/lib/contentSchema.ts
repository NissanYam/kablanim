import { z } from 'zod'
import type { SiteContent } from '../types/content'

const mediaTypeSchema = z.enum(['image', 'video'])

const formFieldSchema = z.object({
  label: z.string().min(1),
  placeholder: z.string().min(1),
})

const siteContentSchema = z.object({
  siteMeta: z.object({
    brandName: z.string().min(1),
    tagline: z.string().min(1),
  }),
  navContent: z.object({
    ctaLabel: z.string().min(1),
    ctaHref: z.string().min(1),
  }),
  heroContent: z.object({
    badge: z.string().min(1),
    headline: z.string().min(1),
    subheadline: z.string().min(1),
    background: z.object({
      type: mediaTypeSchema,
      imageSrc: z.string().min(1),
      videoSrc: z.string().min(1),
      posterSrc: z.string().min(1),
      alt: z.string().min(1),
    }),
    stats: z
      .array(
        z.object({
          value: z.string().min(1),
          label: z.string().min(1),
        }),
      )
      .min(1),
    form: z.object({
      title: z.string().min(1),
      subtitle: z.string().min(1),
      fields: z.object({
        name: formFieldSchema,
        phone: formFieldSchema,
        consent: z.object({
          label: z.string().min(1),
          linkText: z.string().min(1),
          linkHref: z.string().min(1),
        }),
      }),
      submitLabel: z.string().min(1),
      submittingLabel: z.string().min(1),
      submitErrorMessage: z.string().min(1),
      successTitle: z.string().min(1),
      successMessage: z.string().min(1),
    }),
  }),
  formValidationMessages: z.object({
    nameRequired: z.string().min(1),
    nameMin: z.string().min(1),
    phoneRequired: z.string().min(1),
    phoneInvalid: z.string().min(1),
    consentRequired: z.string().min(1),
  }),
  benefitsContent: z.object({
    sectionLabel: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z
      .array(
        z.object({
          id: z.string().min(1),
          icon: z.string().min(1),
          imageSrc: z.string().min(1),
          title: z.string().min(1),
          description: z.string().min(1),
        }),
      )
      .min(1),
  }),
  processContent: z.object({
    sectionLabel: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    steps: z
      .array(
        z.object({
          id: z.string().min(1),
          number: z.number().int().positive(),
          title: z.string().min(1),
          description: z.string().min(1),
        }),
      )
      .min(1),
  }),
  testimonialsContent: z.object({
    sectionLabel: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z
      .array(
        z.object({
          id: z.string().min(1),
          name: z.string().min(1),
          role: z.string().min(1),
          quote: z.string().min(1),
          rating: z.number().int().min(1).max(5),
          mediaType: mediaTypeSchema,
          imageSrc: z.string().min(1),
          videoSrc: z.string().min(1),
          posterSrc: z.string().min(1),
        }),
      )
      .min(1),
  }),
  faqContent: z.object({
    sectionLabel: z.string().min(1),
    title: z.string().min(1),
    subtitle: z.string().min(1),
    items: z
      .array(
        z.object({
          id: z.string().min(1),
          question: z.string().min(1),
          answer: z.string().min(1),
        }),
      )
      .min(1),
  }),
  footerContent: z.object({
    copyright: z.string().min(1),
    links: z.array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        href: z.string().min(1),
      }),
    ),
    disclaimer: z.string().min(1),
  }),
})

export function parseSiteContent(data: unknown): SiteContent {
  return siteContentSchema.parse(data)
}
