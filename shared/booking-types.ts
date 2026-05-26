export type BookingStatus = 'pending' | 'confirmed' | 'cancelled'

export type CustomerInfo = {
  name: string
  email: string
  phone: string
}

export type BookingRecord = {
  id: string
  serviceId: string
  serviceName: string
  date: string
  time: string
  durationMinutes: number
  priceCents: number
  customer: CustomerInfo
  notes?: string
  status: BookingStatus
  stripeSessionId?: string
  createdAt: string
}

export type CreateBookingInput = {
  serviceId: string
  date: string
  time: string
  customer: CustomerInfo
  notes?: string
}
