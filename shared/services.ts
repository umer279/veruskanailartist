export type ServiceRecord = {
  id: string
  name: string
  durationMinutes: number
  priceCents: number
  priceLabel: string
  priceFrom?: boolean
}

export const SERVICE_CATALOG: ServiceRecord[] = [
  { id: 'manicure-estetica', name: 'Manicure estetica', durationMinutes: 30, priceCents: 1800, priceLabel: '€ 18' },
  { id: 'manicure-dry-oil', name: 'Manicure dry/oil', durationMinutes: 30, priceCents: 2000, priceLabel: '€ 20' },
  { id: 'manicure-spa', name: 'Manicure spa', durationMinutes: 30, priceCents: 2000, priceLabel: '€ 20' },
  { id: 'applicazione-semipermanente-mani', name: 'Applicazione semipermanente mani', durationMinutes: 60, priceCents: 4000, priceLabel: '€ 40' },
  { id: 'ricostruzione-unghie', name: 'Ricostruzione Unghie', durationMinutes: 90, priceCents: 7500, priceLabel: 'A partire da € 75', priceFrom: true },
  { id: 'ricostruzione-unghie-extra', name: 'Ricostruzione Unghie Extra', durationMinutes: 120, priceCents: 9500, priceLabel: 'A partire da € 95', priceFrom: true },
  { id: 'ricostruzione-unghie-onicofagiche', name: 'Ricostruzione Unghie onicofagiche', durationMinutes: 90, priceCents: 7500, priceLabel: 'A partire da € 75', priceFrom: true },
  { id: 'ricostruzione-unghie-con-french-inverso', name: 'Ricostruzione Unghie con french inverso', durationMinutes: 150, priceCents: 15000, priceLabel: 'A partire da € 150', priceFrom: true },
  { id: 'nail-art-per-dito-1', name: 'Nail art per dito 1', durationMinutes: 15, priceCents: 1500, priceLabel: '€ 15' },
  { id: 'rimozione-smalto-e-manicure', name: 'Rimozione smalto e manicure', durationMinutes: 60, priceCents: 2000, priceLabel: '€ 20' },
]

export function getServiceRecord(id: string): ServiceRecord | undefined {
  return SERVICE_CATALOG.find((s) => s.id === id)
}
