import { z } from 'zod'

export const customerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  phone: z.string().min(6).max(30),
})

export const createBookingSchema = z.object({
  serviceId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  customer: customerSchema,
  notes: z.string().max(500).optional(),
})

export type CreateBookingBody = z.infer<typeof createBookingSchema>
