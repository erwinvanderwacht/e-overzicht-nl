// Hoofdstuk Datums. Berekend met de kalender, schoolvakanties volgens Rijksoverheid (OCW).
export type DatumSoort = 'feestdagen' | 'vakanties' | 'weeknummer' | 'zomertijd' | 'pasen';
export interface Datum { slug: string; naam: string; titel: string; groep: 'kalender' | 'school'; soort: DatumSoort; jaar?: number; schooljaar?: string; kort: string }

export const DATUMS: Datum[] = [
  { slug: 'weeknummer', naam: 'Weeknummers 2026', titel: 'Welke week is het? Weeknummers 2026', groep: 'kalender', soort: 'weeknummer', jaar: 2026, kort: 'Alle weeknummers van 2026 met de maandag en zondag van elke week. Nederland telt weken volgens ISO: week 1 is de week met de eerste donderdag van het jaar.' },
  { slug: 'weeknummers-2027', naam: 'Weeknummers 2027', titel: 'Weeknummers 2027', groep: 'kalender', soort: 'weeknummer', jaar: 2027, kort: 'Alle weeknummers van 2027 met de maandag en zondag van elke week, volgens de ISO-telling die in Nederland gebruikelijk is.' },
  { slug: 'feestdagen-2026', naam: 'Feestdagen 2026', titel: 'Feestdagen 2026: alle data en vrije dagen', groep: 'kalender', soort: 'feestdagen', jaar: 2026, kort: 'Alle feestdagen van 2026 op een rij: welke dag, welke datum en of het een officiële vrije dag is.' },
  { slug: 'feestdagen-2027', naam: 'Feestdagen 2027', titel: 'Feestdagen 2027: alle data en vrije dagen', groep: 'kalender', soort: 'feestdagen', jaar: 2027, kort: 'Alle feestdagen van 2027 op een rij: welke dag, welke datum en of het een officiële vrije dag is.' },
  { slug: 'pasen', naam: 'Pasen', titel: 'Wanneer is het Pasen? Data 2026 tot 2030', groep: 'kalender', soort: 'pasen', kort: 'Pasen valt elk jaar op een andere zondag. Hier de data van Pasen, Hemelvaart en Pinksteren voor de komende jaren.' },
  { slug: 'zomertijd', naam: 'Zomertijd en wintertijd', titel: 'Wanneer gaat de klok om? Zomertijd en wintertijd', groep: 'kalender', soort: 'zomertijd', kort: 'De klok gaat in de nacht van de laatste zaterdag op zondag van maart een uur vooruit en in oktober een uur terug. Hier de data per jaar.' },
  { slug: 'schoolvakanties-2026-2027', naam: 'Schoolvakanties 2026-2027', titel: 'Schoolvakanties 2026-2027 per regio', groep: 'school', soort: 'vakanties', schooljaar: '2026-2027', kort: 'Alle schoolvakanties van schooljaar 2026-2027 voor regio Noord, Midden en Zuid, volgens de Rijksoverheid.' },
  { slug: 'schoolvakanties-2027-2028', naam: 'Schoolvakanties 2027-2028', titel: 'Schoolvakanties 2027-2028 per regio', groep: 'school', soort: 'vakanties', schooljaar: '2027-2028', kort: 'Alle schoolvakanties van schooljaar 2027-2028 voor regio Noord, Midden en Zuid, volgens de Rijksoverheid.' },
];
export const TGROEPEN: Record<Datum['groep'], string> = { kalender: 'Kalender en feestdagen', school: 'Schoolvakanties' };
