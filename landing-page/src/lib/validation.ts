import { z } from 'zod'
import type { FormValidationMessages } from '../types/content'

const israeliPhoneRegex =
  /^(?:(?:\+|00)972|0)(?:-)?(?:5[0-9]|2|3|4|8|9)(?:-)?\d{3}(?:-)?\d{4}$/

export function createLeadFormSchema(messages: FormValidationMessages) {
  return z.object({
    name: z
      .string()
      .min(1, messages.nameRequired)
      .min(2, messages.nameMin)
      .trim(),
    phone: z
      .string()
      .min(1, messages.phoneRequired)
      .transform((val) => val.replace(/\s/g, ''))
      .refine((val) => israeliPhoneRegex.test(val), {
        message: messages.phoneInvalid,
      }),
    consent: z.literal(true, {
      error: messages.consentRequired,
    }),
  })
}

export type LeadFormValues = z.infer<ReturnType<typeof createLeadFormSchema>>
