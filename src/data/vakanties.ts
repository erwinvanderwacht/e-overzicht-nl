// Schoolvakanties volgens Rijksoverheid (OCW). Herfst- en voorjaarsvakantie zijn adviesdata; kerst-, mei- en zomervakantie zijn verplicht.
// Bron: rijksoverheid.nl/onderwerpen/schoolvakanties, nagelopen 2 december 2026.
export type Regio = 'noord' | 'midden' | 'zuid';
export type Soort = 'herfstvakantie' | 'kerstvakantie' | 'voorjaarsvakantie' | 'meivakantie' | 'zomervakantie';
export const REGIO: Regio[] = ['noord', 'midden', 'zuid'];
export const SOORTEN: Soort[] = ['herfstvakantie', 'kerstvakantie', 'voorjaarsvakantie', 'meivakantie', 'zomervakantie'];
export const SOORT_NAAM: Record<Soort, string> = { herfstvakantie: 'Herfstvakantie', kerstvakantie: 'Kerstvakantie', voorjaarsvakantie: 'Voorjaarsvakantie', meivakantie: 'Meivakantie', zomervakantie: 'Zomervakantie' };
export const ADVIES: Soort[] = ['herfstvakantie', 'voorjaarsvakantie'];

type P = [string, string];
type Jaar = Record<Soort, Record<Regio, P>>;
const zelfde = (p: P) => ({ noord: p, midden: p, zuid: p });

export const SCHOOLJAREN: Record<string, Jaar> = {
  '2024-2025': {
    herfstvakantie: { noord: ['2024-10-19', '2024-10-27'], midden: ['2024-10-19', '2024-10-27'], zuid: ['2024-10-12', '2024-10-20'] },
    kerstvakantie: zelfde(['2024-12-21', '2025-01-05']),
    voorjaarsvakantie: { noord: ['2025-02-15', '2025-02-23'], midden: ['2025-02-22', '2025-03-02'], zuid: ['2025-02-22', '2025-03-02'] },
    meivakantie: zelfde(['2025-04-26', '2025-05-04']),
    zomervakantie: { noord: ['2025-07-12', '2025-08-24'], midden: ['2025-07-19', '2025-08-31'], zuid: ['2025-07-05', '2025-08-17'] },
  },
  '2025-2026': {
    herfstvakantie: { noord: ['2025-10-18', '2025-10-26'], midden: ['2025-10-18', '2025-10-26'], zuid: ['2025-10-11', '2025-10-19'] },
    kerstvakantie: zelfde(['2025-12-20', '2026-01-04']),
    voorjaarsvakantie: { noord: ['2026-02-21', '2026-03-01'], midden: ['2026-02-14', '2026-02-22'], zuid: ['2026-02-14', '2026-02-22'] },
    meivakantie: zelfde(['2026-04-25', '2026-05-03']),
    zomervakantie: { noord: ['2026-07-04', '2026-08-16'], midden: ['2026-07-18', '2026-08-30'], zuid: ['2026-07-11', '2026-08-23'] },
  },
  '2026-2027': {
    herfstvakantie: { noord: ['2026-10-10', '2026-10-18'], midden: ['2026-10-17', '2026-10-25'], zuid: ['2026-10-17', '2026-10-25'] },
    kerstvakantie: zelfde(['2026-12-19', '2027-01-03']),
    voorjaarsvakantie: { noord: ['2027-02-20', '2027-02-28'], midden: ['2027-02-20', '2027-02-28'], zuid: ['2027-02-13', '2027-02-21'] },
    meivakantie: zelfde(['2027-04-24', '2027-05-02']),
    zomervakantie: { noord: ['2027-07-10', '2027-08-22'], midden: ['2027-07-17', '2027-08-29'], zuid: ['2027-07-24', '2027-09-05'] },
  },
  '2027-2028': {
    herfstvakantie: { noord: ['2027-10-16', '2027-10-24'], midden: ['2027-10-16', '2027-10-24'], zuid: ['2027-10-23', '2027-10-31'] },
    kerstvakantie: zelfde(['2027-12-25', '2028-01-09']),
    voorjaarsvakantie: { noord: ['2028-02-19', '2028-02-27'], midden: ['2028-02-26', '2028-03-05'], zuid: ['2028-02-26', '2028-03-05'] },
    meivakantie: zelfde(['2028-04-29', '2028-05-07']),
    zomervakantie: { noord: ['2028-07-15', '2028-08-27'], midden: ['2028-07-08', '2028-08-20'], zuid: ['2028-07-22', '2028-09-03'] },
  },
  '2028-2029': {
    herfstvakantie: { noord: ['2028-10-14', '2028-10-22'], midden: ['2028-10-21', '2028-10-29'], zuid: ['2028-10-21', '2028-10-29'] },
    kerstvakantie: zelfde(['2028-12-23', '2029-01-07']),
    voorjaarsvakantie: { noord: ['2029-02-17', '2029-02-25'], midden: ['2029-02-17', '2029-02-25'], zuid: ['2029-02-10', '2029-02-18'] },
    meivakantie: zelfde(['2029-04-28', '2029-05-06']),
    zomervakantie: { noord: ['2029-07-21', '2029-09-02'], midden: ['2029-07-07', '2029-08-19'], zuid: ['2029-07-14', '2029-08-26'] },
  },
};
export const MEI_EXTRA: Record<string, P> = { '2026-2027': ['2027-05-01', '2027-05-09'], '2027-2028': ['2028-04-22', '2028-04-30'] };
export const HUIDIG_SCHOOLJAAR = '2026-2027';

const D = (s: string) => new Date(s + 'T00:00:00Z');
export interface Blok { schooljaar: string; soort: Soort; regio: Regio; van: Date; tot: Date }
export const alle: Blok[] = Object.entries(SCHOOLJAREN).flatMap(([sj, j]) => SOORTEN.flatMap((s) => REGIO.map((r) => ({ schooljaar: sj, soort: s, regio: r, van: D(j[s][r][0]), tot: D(j[s][r][1]) }))));
// Het kalenderjaar waar een vakantie onder valt (kerstvakantie hoort bij het jaar waarin hij begint)
export const jaarVan = (b: Blok) => b.van.getUTCFullYear();
export const KALENDERJAREN = [2025, 2026, 2027, 2028, 2029];
export const soortJaren = (s: Soort) => [...new Set(alle.filter((b) => b.soort === s).map(jaarVan))].sort();
export const perSoortJaar = (s: Soort, y: number) => alle.filter((b) => b.soort === s && jaarVan(b) === y);
export const perKalenderjaar = (y: number) => alle.filter((b) => jaarVan(b) === y);

export const REGIO_INFO: Record<Regio, { naam: string; provincies: string; uitzonderingen: string }> = {
  noord: { naam: 'Regio Noord', provincies: 'Groningen, Friesland, Drenthe, Overijssel, Noord-Holland en Flevoland (behalve Zeewolde)', uitzonderingen: 'Ook de Gelderse gemeente Hattem en in Utrecht de gemeente Eemnes en de voormalige gemeente Abcoude horen bij regio Noord.' },
  midden: { naam: 'Regio Midden', provincies: 'Zuid-Holland, Utrecht (behalve Eemnes en Abcoude) en de Flevolandse gemeente Zeewolde', uitzonderingen: 'Ook een groot deel van Gelderland hoort bij Midden, zoals Apeldoorn, Ede, Barneveld, Doetinchem, Harderwijk, Tiel, Wageningen en Zutphen. Daarnaast de Brabantse gemeente Altena, behalve de kernen Hank en Dussen.' },
  zuid: { naam: 'Regio Zuid', provincies: 'Limburg, Zeeland en Noord-Brabant (behalve het grootste deel van Altena)', uitzonderingen: 'Ook het zuidoosten van Gelderland hoort bij Zuid, zoals Arnhem, Nijmegen, Wijchen, Zaltbommel, Zevenaar en Duiven. Twijfel je over jouw gemeente? Kijk in de schoolgids of op rijksoverheid.nl.' },
};
