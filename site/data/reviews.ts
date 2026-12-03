// TODO: replace with real Google/Treatwell reviews before go-live.
// These are placeholders – they are also emitted in the JSON-LD.
export interface Review {
  name: string
  text: string
  rating: number
}

export const reviews: Review[] = [
  { name: 'Sarah L.', rating: 5, text: 'Beste Maniküre in Eimsbüttel! Das Team ist super lieb und arbeitet unglaublich sauber.' },
  { name: 'Melanie K.', rating: 5, text: 'Die Pediküre ist ein Traum. Die Massage am Ende macht den Besuch perfekt.' },
  { name: 'Julia M.', rating: 5, text: 'Meine Gelnägel halten locker 4 Wochen ohne abzusplittern. Top Qualität!' },
  { name: 'Anna-Lena S.', rating: 5, text: 'War heute zum ersten Mal da. Sehr freundlich, schickes Studio und tolles Ergebnis.' },
]
