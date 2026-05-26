export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  content: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'come-prenotare-servizio-bellezza',
    title: 'Come Prenotare il Tuo Servizio di Bellezza',
    excerpt:
      'Consigli pratici per prenotare manicure e trattamenti nail art in modo semplice e ottenere l\'esperienza migliore in salone.',
    author: 'Veruska',
    date: '2025-05-11',
    readTime: '3 min',
    content: [
      'Prenotare un servizio di bellezza può sembrare un compito semplice, ma ci sono molte considerazioni da tenere a mente per assicurarti di ottenere l\'esperienza migliore possibile. Che tu stia cercando una manicure classica, un trattamento spa o una ricostruzione in gel, seguire alcuni passaggi chiave può rendere il processo molto più fluido e soddisfacente.',
      'Innanzitutto, definisci il trattamento che desideri. Sul nostro sito trovi l\'elenco completo dei servizi con durata e prezzo indicativi. Se hai dubbi — ad esempio tra manicure estetica e semipermanente — non esitare a contattarci prima della prenotazione.',
      'Utilizza il pulsante «Prenota Ora» per accedere al calendario online e scegliere data e orario disponibili. Ti consigliamo di arrivare qualche minuto prima, senza smalto sulle unghie se devi effettuare una ricostruzione o una rimozione.',
      'Comunica eventuali allergie, sensibilità o preferenze estetiche già in fase di prenotazione: ci aiuta a preparare il posto di lavoro e i prodotti più adatti a te.',
      'Infine, considera la manutenzione: per unghie ricostruite o semipermanente, programma il ritocco nelle settimane successive per mantenere il risultato impeccabile nel tempo.',
    ],
  },
  {
    slug: 'vantaggi-manicure-professionale',
    title: 'I Vantaggi della Manicure Professionale',
    excerpt:
      'Perché affidarsi a una nail artist professionista: salute delle unghie, durata del risultato e benessere.',
    author: 'Veruska',
    date: '2025-05-11',
    readTime: '3 min',
    content: [
      'La cura delle unghie è un aspetto fondamentale della bellezza e del benessere personale. Una manicure professionale non è solo un trattamento estetico: offre numerosi vantaggi per la salute delle unghie e per il nostro stato d\'animo.',
      'Una delle ragioni principali per scegliere un salone professionale è la qualità dei prodotti. Utilizziamo formulazioni selezionate, strumenti sterilizzati e tecniche che rispettano la lamina ungueale, riducendo il rischio di scheggiature o indebolimenti.',
      'La consulenza fa la differenza: forma, lunghezza e colore vengono scelti in base alla mano, allo stile di vita e alle tue preferenze. Un lavoro personalizzato valorizza le proporzioni e dura più a lungo rispetto a un\'applicazione casalinga.',
      'Dal punto di vista del benessere, dedicarsi un\'ora al salone è un vero momento di pausa. Il trattamento spa, ad esempio, combina idratazione, massaggio e cura cuticolare per mani morbide e riposate.',
      'Infine, la manutenzione programmata — ogni 2-3 settimane per il semipermanente, secondo indicazione per le ricostruzioni — mantiene unghie sane e un aspetto curato in ogni occasione.',
    ],
  },
  {
    slug: 'tecniche-nail-art-colori',
    title: 'Tecniche di Nail Art per Colori Perfetti',
    excerpt:
      'Dalla preparazione alla finitura: le tecniche decorative per unghie uniche e colori che durano.',
    author: 'Veruska',
    date: '2025-05-11',
    readTime: '3 min',
    content: [
      'La nail art è un modo fantastico per esprimere la propria personalità e creatività. Con una varietà di tecniche e colori disponibili, è possibile trasformare le unghie in vere opere d\'arte.',
      'La preparazione è il primo passo fondamentale: limatura delicata, eliminazione del lucido superficiale e applicazione di primer o base coat adeguati garantiscono l\'adesione del colore e la tenuta nel tempo.',
      'Per colori intensi e uniformi, si lavora a strati sottili: due o tre passate sottili di smalto o gel, catalizzate correttamente, offrono un risultato più brillante di un\'unica applicazione spessa.',
      'Le tecniche decorative — french, ombré, foil, pietre e dettagli metallici — richiedono precisione e strumenti dedicati. Ogni decorazione «per dito» può essere combinata con una base neutra per un effetto elegante senza eccessi.',
      'La finitura con top coat di qualità protegge il disegno e aumenta la resistenza ai piccoli urti quotidiani. Con la cura consigliata in salone, il colore resta vivido fino al prossimo appuntamento.',
    ],
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
