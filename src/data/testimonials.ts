export type Testimonial = {
  id: string
  quote: string
  author: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'elena',
    quote:
      "L'estetica è diventata il mio momento di relax quotidiano. Il servizio è impeccabile e i risultati sono davvero unico. Grazie Veruska!",
    author: 'Elena R.',
  },
  {
    id: 'marco',
    quote:
      'Come artista, cerco sempre nuovi ispirazioni. Il salone offre un ambiente sereno e prodotti di alta qualità che trasformano ogni manicure in un capolavoro.',
    author: 'Marco T.',
  },
  {
    id: 'sofia',
    quote:
      'La cura e l\'attenzione ai dettagli sono ciò che rende il Veruska unico. Un salone dove ogni cliente è trattato come una regina.',
    author: 'Sofia M.',
  },
]
