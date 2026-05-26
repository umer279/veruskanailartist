import { z } from 'zod'

export type CustomerFormValues = {
  name: string
  email: string
  phone: string
  notes: string
}

export type CustomerField = keyof CustomerFormValues

export type FieldErrors = Partial<Record<CustomerField, string>>

const phoneRegex = /^[+]?[\d\s().-]{6,30}$/

export const customerFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Inserisci almeno 2 caratteri')
    .max(100, 'Massimo 100 caratteri'),
  email: z
    .string()
    .trim()
    .min(1, 'L\'email è obbligatoria')
    .email('Inserisci un\'email valida')
    .max(200, 'Email troppo lunga'),
  phone: z
    .string()
    .trim()
    .min(6, 'Inserisci un numero di telefono valido (min. 6 cifre)')
    .max(30, 'Numero troppo lungo')
    .regex(
      phoneRegex,
      'Usa solo numeri, spazi e i caratteri + ( ) -',
    ),
  notes: z
    .string()
    .max(500, 'Le note non possono superare 500 caratteri'),
})

export function validateCustomerForm(values: CustomerFormValues): FieldErrors {
  const result = customerFormSchema.safeParse(values)
  if (result.success) return {}

  const errors: FieldErrors = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as CustomerField
    if (field && !errors[field]) {
      errors[field] = issue.message
    }
  }
  return errors
}

export function validateCustomerField(
  field: CustomerField,
  values: CustomerFormValues,
): string | undefined {
  return validateCustomerForm(values)[field]
}
