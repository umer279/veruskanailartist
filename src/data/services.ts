export type Service = {
  id: string
  name: string
  description: string
  duration: string
  durationMinutes: number
  priceLabel: string
  priceCents: number
  priceFrom?: boolean
}

export const services: Service[] = [
  {
    id: 'manicure-estetica',
    name: 'Manicure estetica',
    description: 'Unghie perfette con consulenza professionale',
    duration: '30 minuti',
    durationMinutes: 30,
    priceLabel: '€ 18',
    priceCents: 1800,
  },
  {
    id: 'manicure-dry-oil',
    name: 'Manicure dry/oil',
    description: 'Manicure delicata con trattamento nutriente oil',
    duration: '30 minuti',
    durationMinutes: 30,
    priceLabel: '€ 20',
    priceCents: 2000,
  },
  {
    id: 'manicure-spa',
    name: 'Manicure spa',
    description: 'Trattamento spa rilassante per mani morbide e curate.',
    duration: '30 minuti',
    durationMinutes: 30,
    priceLabel: '€ 20',
    priceCents: 2000,
  },
  {
    id: 'applicazione-semipermanente-mani',
    name: 'Applicazione semipermanente mani',
    description:
      'Semipermanente rinforzato per unghie resistenti e impeccabili.',
    duration: '1 ora',
    durationMinutes: 60,
    priceLabel: '€ 40',
    priceCents: 4000,
  },
  {
    id: 'ricostruzione-unghie',
    name: 'Ricostruzione Unghie',
    description:
      'Ricostruzione personalizzata in gel, acrygel o acrilico.',
    duration: '1 ora 30 minuti',
    durationMinutes: 90,
    priceLabel: 'A partire da € 75',
    priceCents: 7500,
    priceFrom: true,
  },
  {
    id: 'ricostruzione-unghie-extra',
    name: 'Ricostruzione Unghie Extra',
    description:
      'Ricostruzione personalizzata in gel, acrygel o acrilico extra.',
    duration: '2 ore',
    durationMinutes: 120,
    priceLabel: 'A partire da € 95',
    priceCents: 9500,
    priceFrom: true,
  },
  {
    id: 'ricostruzione-unghie-onicofagiche',
    name: 'Ricostruzione Unghie onicofagiche',
    description:
      'Ricostruzione personalizzata in gel, acrygel o acrilico.',
    duration: '1 ora 30 minuti',
    durationMinutes: 90,
    priceLabel: 'A partire da € 75',
    priceCents: 7500,
    priceFrom: true,
  },
  {
    id: 'ricostruzione-unghie-con-french-inverso',
    name: 'Ricostruzione Unghie con french inverso',
    description:
      'Ricostruzione effetto vetro in gel, acrygel o acrilico.',
    duration: '2 ore 30 minuti',
    durationMinutes: 150,
    priceLabel: 'A partire da € 150',
    priceCents: 15000,
    priceFrom: true,
  },
  {
    id: 'nail-art-per-dito-1',
    name: 'Nail art per dito 1',
    description: 'Decorazione nail art personalizzata su un dito.',
    duration: '15 minuti',
    durationMinutes: 15,
    priceLabel: '€ 15',
    priceCents: 1500,
  },
  {
    id: 'rimozione-smalto-e-manicure',
    name: 'Rimozione smalto e manicure',
    description: 'Rimozione delicata e manicure per unghie curate.',
    duration: '1 ora',
    durationMinutes: 60,
    priceLabel: '€ 20',
    priceCents: 2000,
  },
]

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id)
}
