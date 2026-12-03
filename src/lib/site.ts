import { INLOGGEN, GROEPEN, type Inlog } from '../data/inloggen';
import { OPZEGGEN, OGROEPEN, type Opzeg } from '../data/opzeggen';
import { AANVRAGEN, AGROEPEN } from '../data/aanvragen';
import { AANMAKEN, MGROEPEN } from '../data/aanmaken';
import { DOWNLOADEN, DGROEPEN } from '../data/downloaden';
import { DATUMS, TGROEPEN } from '../data/datums';
export const SITE = 'https://www.e-overzicht.nl';
export const NAME = 'E-overzicht.nl';
export const GECONTROLEERD = '3 december 2026';

export const HOOFDSTUKKEN = [
  { nr: 1, slug: 'inloggen', titel: 'Inloggen', sub: 'Mail, overheid, bank, zorg, energie en apps' },
  { nr: 2, slug: 'opzeggen', titel: 'Opzeggen', sub: 'Loterijen, streaming, internet en meer' },
  { nr: 3, slug: 'aanvragen', titel: 'Aanvragen', sub: 'Toeslagen, uitkeringen, documenten en DigiD' },
  { nr: 4, slug: 'aanmaken', titel: 'Aanmaken', sub: 'E-mailadres, accounts en social media' },
  { nr: 5, slug: 'downloaden', titel: 'Downloaden', sub: 'Programma\'s, apps en officiële documenten' },
  { nr: 6, slug: 'datums', titel: 'Datums', sub: 'Weeknummers, feestdagen en schoolvakanties' },
] as const;

const order = <T extends { groep: string }>(items: T[], groepen: Record<string, string>) =>
  Object.keys(groepen).flatMap((g) => items.filter((i) => i.groep === g));

export const INL: (Inlog & { par: string })[] = order(INLOGGEN, GROEPEN).map((x, i) => ({ ...x, par: `1.${String(i + 1).padStart(2, '0')}` }));
export const OPZ: (Opzeg & { par: string })[] = order(OPZEGGEN, OGROEPEN).map((x, i) => ({ ...x, par: `2.${String(i + 1).padStart(2, '0')}` }));
export const AAN = order(AANVRAGEN, AGROEPEN);
export const MAK = order(AANMAKEN, MGROEPEN);
export const DWN = order(DOWNLOADEN, DGROEPEN);
export const DAT = order(DATUMS, TGROEPEN);
export { GROEPEN, OGROEPEN, AGROEPEN, MGROEPEN, DGROEPEN, TGROEPEN };
// Alle pagina's per hoofdstuk voor zoeken, sitemap en llms.txt
export const ALLES = [
  ...INL.map((p) => ({ t: `${p.naam} inloggen`, u: `/inloggen/${p.slug}/`, k: p.kort, h: 'Inloggen' })),
  ...OPZ.map((p) => ({ t: `${p.naam} opzeggen`, u: `/opzeggen/${p.slug}/`, k: p.kort, h: 'Opzeggen' })),
  ...AAN.map((p) => ({ t: p.titel, u: `/aanvragen/${p.slug}/`, k: p.kort, h: 'Aanvragen' })),
  ...MAK.map((p) => ({ t: p.titel, u: `/aanmaken/${p.slug}/`, k: p.kort, h: 'Aanmaken' })),
  ...DWN.map((p) => ({ t: p.titel, u: `/downloaden/${p.slug}/`, k: p.kort, h: 'Downloaden' })),
  ...DAT.map((p) => ({ t: p.titel, u: `/datums/${p.slug}/`, k: p.kort, h: 'Datums' })),
];


// AdSense: zet hier het slot-id van de e-overzicht-unit zodra de site is goedgekeurd.
export const ADSENSE_CLIENT = 'ca-pub-9944177034374776';
export const AD_SLOT_RAIL: string | null = null;
