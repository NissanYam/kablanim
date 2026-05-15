export type MediaType = 'image' | 'video'

export interface SiteMeta {
  brandName: string
  tagline: string
}

export interface NavContent {
  ctaLabel: string
  ctaHref: string
}

export interface HeroBackground {
  type: MediaType
  imageSrc: string
  videoSrc: string
  posterSrc: string
  alt: string
}

export interface HeroStat {
  value: string
  label: string
}

export interface FormField {
  label: string
  placeholder: string
}

export interface ConsentField {
  label: string
  linkText: string
  linkHref: string
}

export interface HeroForm {
  title: string
  subtitle: string
  fields: {
    name: FormField
    phone: FormField
    consent: ConsentField
  }
  submitLabel: string
  submittingLabel: string
  submitErrorMessage: string
  successTitle: string
  successMessage: string
}

export interface HeroContent {
  badge: string
  headline: string
  subheadline: string
  background: HeroBackground
  stats: HeroStat[]
  form: HeroForm
}

export interface FormValidationMessages {
  nameRequired: string
  nameMin: string
  phoneRequired: string
  phoneInvalid: string
  consentRequired: string
}

export interface BenefitItem {
  id: string
  icon: string
  imageSrc: string
  title: string
  description: string
}

export interface BenefitsContent {
  sectionLabel: string
  title: string
  subtitle: string
  items: BenefitItem[]
}

export interface ProcessStep {
  id: string
  number: number
  title: string
  description: string
}

export interface ProcessContent {
  sectionLabel: string
  title: string
  subtitle: string
  steps: ProcessStep[]
}

export interface TestimonialItem {
  id: string
  name: string
  role: string
  quote: string
  rating: number
  mediaType: MediaType
  imageSrc: string
  videoSrc: string
  posterSrc: string
}

export interface TestimonialsContent {
  sectionLabel: string
  title: string
  subtitle: string
  items: TestimonialItem[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqContent {
  sectionLabel: string
  title: string
  subtitle: string
  items: FaqItem[]
}

export interface FooterLink {
  id: string
  label: string
  href: string
}

export interface FooterContent {
  copyright: string
  links: FooterLink[]
  disclaimer: string
}

export interface SiteContent {
  siteMeta: SiteMeta
  navContent: NavContent
  heroContent: HeroContent
  formValidationMessages: FormValidationMessages
  benefitsContent: BenefitsContent
  processContent: ProcessContent
  testimonialsContent: TestimonialsContent
  faqContent: FaqContent
  footerContent: FooterContent
}
