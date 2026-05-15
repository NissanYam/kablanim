import { z } from 'zod'

const israeliPhoneRegex =
  /^(?:(?:\+|00)972|0)(?:-)?(?:5[0-9]|2|3|4|8|9)(?:-)?\d{3}(?:-)?\d{4}$/

export const leadBodySchema = z.object({
  name: z.string().min(2).trim(),
  phone: z
    .string()
    .min(1)
    .transform((val) => val.replace(/\s/g, ''))
    .refine((val) => israeliPhoneRegex.test(val), { message: 'Invalid phone' }),
  consent: z.literal(true),
})
