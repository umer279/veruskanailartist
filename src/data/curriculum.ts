export type Course = {
  id: string
  title: string
  school: string
  description: string
  year: string
}

export type CurriculumCategory = {
  id: string
  title: string
  courses: Course[]
}

export const curriculumCategories: CurriculumCategory[] = [
  {
    id: 'ricostruzione',
    title: 'Ricostruzione unghie / gel system',
    courses: [
      {
        id: 'ritocco-unghie-difficili',
        title: 'Ritocco e Unghie Difficili',
        school: 'K. Bandrovska School',
        description:
          'Formazione specifica sulla correzione di imperfezioni strutturali e gestione delle problematiche più comuni nelle ricostruzioni.',
        year: '2013',
      },
      {
        id: 'gel-manicure',
        title: 'Gel Manicure',
        school: 'K. Bandrovska School',
        description:
          'Tecniche professionali di manicure con gel, finalizzate a ottenere un risultato naturale, brillante e di lunga durata.',
        year: '2013',
      },
      {
        id: 'ricostruzione-gel-ultra-slim',
        title: 'Ricostruzione Gel Ultra Slim',
        school: 'K. Bandrovska School',
        description:
          'Specializzazione nella realizzazione di ricostruzioni ultra sottili, leggere ed eleganti, mantenendo resistenza e naturalezza dell\'unghia.',
        year: '2013',
      },
      {
        id: 'easy-gel-basic',
        title: 'Easy GEL – Basic Level',
        school: 'K. Bandrovska School',
        description:
          'Corso dedicato all\'utilizzo del gel costruttore con tecniche moderne di applicazione, modellatura e rifinitura per ottenere unghie eleganti e naturali.',
        year: '2013',
      },
      {
        id: 'corso-base-lcn',
        title: 'Corso Base Completo LCN – Ricostruzione Unghie',
        school: 'LCN BeautySchool',
        description:
          'Formazione completa sul sistema professionale LCN, focalizzata sulle tecniche di ricostruzione, corretta limatura, gestione dei prodotti professionali e realizzazione di un lavoro preciso e duraturo.',
        year: '2011',
      },
      {
        id: 'corso-base-robynails',
        title: 'Corso Base di Ricostruzione Unghie',
        school: 'RobyNails',
        description:
          'Percorso introduttivo dedicato alle tecniche fondamentali di ricostruzione unghie, con studio della preparazione dell\'unghia naturale, applicazione del gel e struttura base per un risultato estetico e resistente.',
        year: '2006',
      },
    ],
  },
  {
    id: 'nail-art',
    title: 'Nail art & decorazioni',
    courses: [
      {
        id: 'forme-alternative',
        title: 'Forme Alternative',
        school: 'K. Bandrovska School',
        description:
          'Corso avanzato dedicato alla realizzazione di forme particolari e moderne, sviluppando precisione tecnica e capacità strutturale.',
        year: '2013',
      },
      {
        id: 'christmas-shade',
        title: 'Christmas Shade',
        school: 'K. Bandrovska School',
        description:
          'Seminario stagionale dedicato alle nail art natalizie, con combinazioni di colori, glitter ed effetti decorativi a tema festivo.',
        year: '2013',
      },
      {
        id: 'farfalle',
        title: 'Il mondo delle farfalle',
        school: 'K. Bandrovska School',
        description:
          'Corso creativo focalizzato su decorazioni artistiche ispirate alle farfalle, con tecniche decorative dettagliate e utilizzo di effetti cromatici.',
        year: '2013',
      },
      {
        id: 'metalli-pietre',
        title: 'Metalli e Pietre Preziose',
        school: 'K. Bandrovska School',
        description:
          'Seminario dedicato alle decorazioni luxury, con utilizzo di dettagli metallici, strass e pietre decorative per nail art raffinate ed eleganti.',
        year: '2013',
      },
      {
        id: 'nail-art-base',
        title: 'Nail Art Base',
        school: 'LCN BeautySchool',
        description:
          'Introduzione alle principali tecniche decorative per unghie, con studio di colori, disegni base e applicazioni creative per personalizzare ogni trattamento.',
        year: '2011',
      },
    ],
  },
  {
    id: 'avanzate',
    title: 'Tecniche avanzate / specializzazioni',
    courses: [
      {
        id: 'focus-nail-form',
        title: 'Focus Nail Form',
        school: 'Isabella Caccamese Academy',
        description:
          'Specializzazione nell\'utilizzo delle nail form professionali per creare strutture precise, resistenti e perfettamente bilanciate.',
        year: '2022',
      },
      {
        id: 'acrilico-french-adv',
        title: 'Acrilico Sculturale French Base',
        school: 'Niko Nail Care Formazione Professionale',
        description:
          'Corso professionale avanzato sulle tecniche di acrilico sculturale French, con focus sulla costruzione della struttura e perfezione estetica della linea French.',
        year: '2025',
      },
      {
        id: 'french-allungamento-adv',
        title: 'French e Allungamento Letto Ungueale',
        school: 'K. Bandrovska School',
        description:
          'Approfondimento tecnico sulla French manicure professionale e sulle tecniche di allungamento ottico del letto ungueale.',
        year: '2013',
      },
    ],
  },
]
