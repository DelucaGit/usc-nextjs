// Träningsgrupperna i "Bli medlem". Alla besökare ser samma lista, och målgruppen står
// som rubrik i stället för att listan filtreras på kön.
export const sportGroups = [
  {
    heading: 'Grupper för alla',
    sports: ['Brottarlekis (3-6 år)', 'Anpassad brottning (7-12 år)', 'Fys & konditionsträningar'],
  },
  {
    heading: 'Grupper för tjejer och kvinnor',
    sports: ['BJJ kvinnor', 'Grappling tjejer (6-12 år)'],
  },
  {
    heading: 'Grupper för killar och män',
    sports: ['Boxning', 'BJJ', 'Brottning (18+ år)', 'Brottning ungdom (6-14 år)'],
  },
] as const;

export type Sport = (typeof sportGroups)[number]['sports'][number];

export const sportValues = sportGroups.flatMap((group) => group.sports) as [Sport, ...Sport[]];

// Används bara av provträningssidan (/provtrana), som fortfarande har det gamla flödet.
export const listOfSports: ListOfSports = {
    men: [
      'Boxning',
      'BJJ',
      'Fys & konditionsträningar',
      'Brottning (18+ år)',
      'Brottning ungdom (6-14 år)',
      'Anpassad brottning (7-12 år)',
      'Brottarlekis (3-6 år)',
    ],
    women: [
      'BJJ',
      'Grappling (6-12 år)',
      'Brottarlekis (3-6 år)',
      'Anpassad brottning (7-12 år)',
      'Fys & konditionsträningar'
    ],
  }
