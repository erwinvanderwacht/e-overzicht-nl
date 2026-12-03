// Rekenhulp voor datums: feestdagen, weeknummers, zomertijd. Alles in lokale kalenderdatums (geen tijdzones).
export const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
export const DAGEN = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
export const DAGEN_KORT = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];

export const d = (y: number, m: number, day: number) => new Date(Date.UTC(y, m - 1, day));
export const plus = (dt: Date, n: number) => new Date(dt.getTime() + n * 864e5);
export const iso = (dt: Date) => dt.toISOString().slice(0, 10);
export const dag = (dt: Date) => DAGEN[dt.getUTCDay()];
export const nl = (dt: Date, metDag = false) => `${metDag ? dag(dt) + ' ' : ''}${dt.getUTCDate()} ${MAANDEN[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`;
export const nlKort = (dt: Date) => `${dt.getUTCDate()} ${MAANDEN[dt.getUTCMonth()]}`;
export const isSchrikkel = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

export function pasen(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, dd = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - dd - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const maand = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return d(y, maand, day);
}
// n-de weekdag (0 = zondag) van een maand; n = -1 voor de laatste
export function nDag(y: number, m: number, wd: number, n: number) {
  if (n > 0) { const first = d(y, m, 1); return plus(first, ((wd - first.getUTCDay() + 7) % 7) + (n - 1) * 7); }
  const last = d(y, m + 1, 0); return plus(last, -((last.getUTCDay() - wd + 7) % 7));
}
export const koningsdag = (y: number) => { const k = d(y, 4, 27); return k.getUTCDay() === 0 ? d(y, 4, 26) : k; };

export interface Feestdag { slug: string; naam: string; datum: Date; vrij: boolean; soort: 'officieel' | 'christelijk' | 'overig'; uitleg: string }

export function feestdagen(y: number): Feestdag[] {
  const p = pasen(y);
  const lijst: Feestdag[] = [
    { slug: 'nieuwjaarsdag', naam: 'Nieuwjaarsdag', datum: d(y, 1, 1), vrij: true, soort: 'officieel', uitleg: 'De eerste dag van het jaar is een officiële feestdag.' },
    { slug: 'valentijnsdag', naam: 'Valentijnsdag', datum: d(y, 2, 14), vrij: false, soort: 'overig', uitleg: 'Dag van de liefde, geen vrije dag.' },
    { slug: 'carnaval', naam: 'Carnaval', datum: plus(p, -49), vrij: false, soort: 'overig', uitleg: 'Carnaval duurt van zondag tot en met dinsdag, zeven weken voor Pasen. Vooral gevierd in Brabant en Limburg.' },
    { slug: 'goede-vrijdag', naam: 'Goede Vrijdag', datum: plus(p, -2), vrij: false, soort: 'christelijk', uitleg: 'De vrijdag voor Pasen. Wettelijk geen vrije dag, wel bij een deel van de werkgevers en scholen.' },
    { slug: 'pasen', naam: 'Pasen', datum: p, vrij: true, soort: 'christelijk', uitleg: 'Eerste en tweede paasdag (zondag en maandag) zijn officiële feestdagen.' },
    { slug: 'koningsdag', naam: 'Koningsdag', datum: koningsdag(y), vrij: true, soort: 'officieel', uitleg: 'De verjaardag van koning Willem-Alexander (27 april). Valt die op zondag, dan is Koningsdag op zaterdag 26 april.' },
    { slug: 'dodenherdenking', naam: 'Dodenherdenking', datum: d(y, 5, 4), vrij: false, soort: 'overig', uitleg: 'Om 20.00 uur twee minuten stilte. Geen vrije dag.' },
    { slug: 'bevrijdingsdag', naam: 'Bevrijdingsdag', datum: d(y, 5, 5), vrij: true, soort: 'officieel', uitleg: 'Officiële feestdag. Of je vrij bent, hangt af van je cao: vaak alleen in lustrumjaren (2025, 2030).' },
    { slug: 'moederdag', naam: 'Moederdag', datum: nDag(y, 5, 0, 2), vrij: false, soort: 'overig', uitleg: 'De tweede zondag van mei.' },
    { slug: 'hemelvaartsdag', naam: 'Hemelvaartsdag', datum: plus(p, 39), vrij: true, soort: 'christelijk', uitleg: 'Altijd op een donderdag, 39 dagen na Pasen.' },
    { slug: 'pinksteren', naam: 'Pinksteren', datum: plus(p, 49), vrij: true, soort: 'christelijk', uitleg: 'Eerste en tweede pinksterdag (zondag en maandag), zeven weken na Pasen.' },
    { slug: 'vaderdag', naam: 'Vaderdag', datum: nDag(y, 6, 0, 3), vrij: false, soort: 'overig', uitleg: 'De derde zondag van juni.' },
    { slug: 'prinsjesdag', naam: 'Prinsjesdag', datum: nDag(y, 9, 2, 3), vrij: false, soort: 'overig', uitleg: 'De derde dinsdag van september: de koning leest de troonrede voor en de begroting wordt gepresenteerd.' },
    { slug: 'dierendag', naam: 'Dierendag', datum: d(y, 10, 4), vrij: false, soort: 'overig', uitleg: 'Op 4 oktober, de naamdag van Franciscus van Assisi.' },
    { slug: 'halloween', naam: 'Halloween', datum: d(y, 10, 31), vrij: false, soort: 'overig', uitleg: 'Op 31 oktober, de avond voor Allerheiligen.' },
    { slug: 'sint-maarten', naam: 'Sint-Maarten', datum: d(y, 11, 11), vrij: false, soort: 'overig', uitleg: 'Op 11 november lopen kinderen met lampionnen langs de deuren.' },
    { slug: 'sinterklaas', naam: 'Sinterklaas', datum: d(y, 12, 5), vrij: false, soort: 'overig', uitleg: 'Pakjesavond is op 5 december, de avond voor de naamdag van Sint-Nicolaas.' },
    { slug: 'kerst', naam: 'Kerstmis', datum: d(y, 12, 25), vrij: true, soort: 'christelijk', uitleg: 'Eerste en tweede kerstdag (25 en 26 december) zijn officiële feestdagen.' },
    { slug: 'oudejaarsdag', naam: 'Oudejaarsdag', datum: d(y, 12, 31), vrij: false, soort: 'overig', uitleg: 'Geen officiële feestdag, wel vaak een korte werkdag.' },
  ];
  return lijst.sort((a, b) => a.datum.getTime() - b.datum.getTime());
}
// Officiële (wettelijk erkende) vrije dagen, met tweede dagen erbij
export function vrijeDagen(y: number) {
  const p = pasen(y);
  return [
    { naam: 'Nieuwjaarsdag', datum: d(y, 1, 1) },
    { naam: 'Eerste paasdag', datum: p }, { naam: 'Tweede paasdag', datum: plus(p, 1) },
    { naam: 'Koningsdag', datum: koningsdag(y) },
    { naam: 'Bevrijdingsdag', datum: d(y, 5, 5), noot: 'alleen vrij als je cao dat regelt' },
    { naam: 'Hemelvaartsdag', datum: plus(p, 39) },
    { naam: 'Eerste pinksterdag', datum: plus(p, 49) }, { naam: 'Tweede pinksterdag', datum: plus(p, 50) },
    { naam: 'Eerste kerstdag', datum: d(y, 12, 25) }, { naam: 'Tweede kerstdag', datum: d(y, 12, 26) },
  ] as { naam: string; datum: Date; noot?: string }[];
}
// De feestdagen die een eigen pagina per jaar krijgen
export const FEEST_PAGINAS = ['pasen', 'koningsdag', 'hemelvaartsdag', 'pinksteren', 'kerst', 'sinterklaas', 'carnaval', 'moederdag', 'vaderdag', 'goede-vrijdag', 'bevrijdingsdag', 'prinsjesdag'];
export const feestdag = (slug: string, y: number) => feestdagen(y).find((f) => f.slug === slug)!;

// ISO-weeknummers
export function isoWeek(dt: Date) {
  const t = new Date(dt.getTime()); const wd = (t.getUTCDay() + 6) % 7;
  t.setUTCDate(t.getUTCDate() - wd + 3);
  const jaar = t.getUTCFullYear(); const eerste = d(jaar, 1, 4);
  return { week: 1 + Math.round(((t.getTime() - eerste.getTime()) / 864e5 - 3 + ((eerste.getUTCDay() + 6) % 7)) / 7), jaar };
}
export function weken(y: number) {
  const jan4 = d(y, 1, 4); let ma = plus(jan4, -((jan4.getUTCDay() + 6) % 7));
  const out: { nr: number; van: Date; tot: Date }[] = [];
  while (isoWeek(ma).jaar === y) { out.push({ nr: isoWeek(ma).week, van: ma, tot: plus(ma, 6) }); ma = plus(ma, 7); }
  return out;
}
export const zomertijd = (y: number) => ({ start: nDag(y, 3, 0, -1), eind: nDag(y, 10, 0, -1) });
export const seizoenen = (y: number) => {
  // Astronomische seizoenen (benadering op de dag; wijkt hooguit een dag af)
  const tab: Record<number, [number, number, number, number]> = { 2024: [20, 20, 22, 21], 2025: [20, 21, 22, 21], 2026: [20, 21, 23, 21], 2027: [20, 21, 23, 22], 2028: [20, 20, 22, 21], 2029: [20, 21, 22, 21], 2030: [20, 21, 22, 21] };
  const t = tab[y] ?? [20, 21, 22, 21];
  return [{ naam: 'Lente', start: d(y, 3, t[0]) }, { naam: 'Zomer', start: d(y, 6, t[1]) }, { naam: 'Herfst', start: d(y, 9, t[2]) }, { naam: 'Winter', start: d(y, 12, t[3]) }];
};

export const JAREN = [2024, 2025, 2026, 2027, 2028, 2029, 2030];
export const HUIDIG = 2026;
