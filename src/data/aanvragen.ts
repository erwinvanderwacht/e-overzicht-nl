// Hoofdstuk Aanvragen. Feiten en bedragen nagelopen op 2 december 2026 bij de officiële instanties.
import { gidsen, type Gids } from './_bron-aanvragen';
import type { QA } from './inloggen';

export interface Aanvraag {
  slug: string; naam: string; titel: string; groep: 'toeslagen' | 'werk' | 'studie' | 'documenten' | 'overig';
  kort: string; instantie: string; url: string; urlLabel: string;
  feiten: [string, string][]; nodig: string[]; stappen: string[]; letop: string[]; faq: QA[];
}
const SKIP = new Set(['bijstandsuitkering-aanvragen', 'duo-aanvragen', 'digid-code-aanvragen', 'uitkering-aanvragen']);
const groep = (c: Gids['cat']): Aanvraag['groep'] => (c === 'overige-aanvragen' ? 'overig' : c);
const strip = (s: string) => s.replace(/\*\*/g, '');
export const AANVRAGEN: Aanvraag[] = gidsen.filter((g) => !SKIP.has(g.slug)).map((g) => ({
  slug: ({ 'uwv-aanvragen': 'ww-uitkering' } as Record<string, string>)[g.slug] ?? g.slug.replace(/-aanvragen$/, ''),
  titel: g.h1,
  naam: g.naam,
  groep: groep(g.cat),
  kort: strip(g.kort),
  instantie: g.instantie,
  url: g.link,
  urlLabel: g.linkLabel,
  feiten: g.feiten,
  nodig: g.nodig ?? [],
  stappen: g.stappen,
  letop: g.letop ?? [],
  faq: g.faq.map((f) => ({ v: f.q, a: strip(f.a) })),
}));
export const AGROEPEN: Record<Aanvraag['groep'], string> = {
  documenten: 'Documenten en DigiD', toeslagen: 'Toeslagen', werk: 'Werk, uitkering en pensioen', studie: 'Studie en rijbewijs', overig: 'Overig',
};
