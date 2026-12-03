import { INLOGGEN, GROEPEN, type Inlog } from '../data/inloggen';
import { OPZEGGEN, OGROEPEN, type Opzeg } from '../data/opzeggen';
export const SITE = 'https://www.e-overzicht.nl';
export const NAME = 'E-overzicht.nl';
export const GECONTROLEERD = '3 december 2026';

export const HOOFDSTUKKEN = [
  { nr: 1, slug: 'inloggen', titel: 'Inloggen', sub: 'Mail, overheid, bank, zorg, energie en apps' },
  { nr: 2, slug: 'opzeggen', titel: 'Opzeggen', sub: 'Loterijen, streaming, internet en meer' },
] as const;

const order = <T extends { groep: string }>(items: T[], groepen: Record<string, string>) =>
  Object.keys(groepen).flatMap((g) => items.filter((i) => i.groep === g));

export const INL: (Inlog & { par: string })[] = order(INLOGGEN, GROEPEN).map((x, i) => ({ ...x, par: `1.${String(i + 1).padStart(2, '0')}` }));
export const OPZ: (Opzeg & { par: string })[] = order(OPZEGGEN, OGROEPEN).map((x, i) => ({ ...x, par: `2.${String(i + 1).padStart(2, '0')}` }));
export { GROEPEN, OGROEPEN };


// AdSense: zet hier het slot-id van de e-overzicht-unit zodra de site is goedgekeurd.
export const ADSENSE_CLIENT = 'ca-pub-9944177034374776';
export const AD_SLOT_RAIL: string | null = null;
