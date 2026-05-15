import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSiteContent } from '../../context/ContentContext'
import { createLeadFormSchema, type LeadFormValues } from '../../lib/validation'
import { FadeIn } from '../ui/FadeIn'

export function LeadForm() {
  const { heroContent, formValidationMessages } = useSiteContent()
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    title,
    subtitle,
    fields,
    submitLabel,
    submittingLabel,
    submitErrorMessage,
    successTitle,
    successMessage,
  } = heroContent.form

  const leadsEndpoint = import.meta.env.VITE_LEADS_API_URL?.trim() || '/api/leads'

  const schema = useMemo(
    () => createLeadFormSchema(formValidationMessages),
    [formValidationMessages],
  )

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', consent: undefined },
  })

  const onSubmit = async (data: LeadFormValues) => {
    setSubmitError(null)
    try {
      const response = await fetch(leadsEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        setSubmitError(submitErrorMessage)
        return
      }

      setSubmitted(true)
    } catch {
      setSubmitError(submitErrorMessage)
    }
  }

  if (submitted) {
    return (
      <FadeIn className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 size-12 text-emerald-600" />
        <h3 className="text-xl font-bold text-slate-900">{successTitle}</h3>
        <p className="mt-2 text-slate-600">{successMessage}</p>
      </FadeIn>
    )
  }

  return (
    <FadeIn
      id="lead-form"
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-8"
    >
      <div className="mb-6 text-center">
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
            {fields.name.label}
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder={fields.name.placeholder}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            {...register('name')}
          />
          {errors.name && (
            <p className="mt-1.5 text-sm text-red-600" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-700">
            {fields.phone.label}
          </label>
          <input
            id="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder={fields.phone.placeholder}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-start text-slate-900 transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            {...register('phone')}
          />
          {errors.phone && (
            <p className="mt-1.5 text-sm text-red-600" role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 size-4 shrink-0 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              {...register('consent')}
            />
            <span className="text-sm leading-relaxed text-slate-600">
              {fields.consent.label}
              <a
                href={fields.consent.linkHref}
                className="font-medium text-brand-600 underline-offset-2 hover:underline"
              >
                {fields.consent.linkText}
              </a>
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1.5 text-sm text-red-600" role="alert">
              {errors.consent.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden />
              {submittingLabel}
            </>
          ) : (
            submitLabel
          )}
        </button>
        {submitError && (
          <p className="text-center text-sm text-red-600" role="alert">
            {submitError}
          </p>
        )}
      </form>
    </FadeIn>
  )
}
