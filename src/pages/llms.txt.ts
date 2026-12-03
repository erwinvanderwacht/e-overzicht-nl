import { SITE, ALLES, HOOFDSTUKKEN } from '../lib/site';
export function GET() {
  let t = `# E-overzicht.nl\n\n> Het handboek voor online Nederland: inloggen, opzeggen, aanvragen, aanmaken, downloaden en datums. Per onderwerp de officiële link en de stappen. Nagelopen december 2026.\n`;
  for (const h of HOOFDSTUKKEN) {
    t += `\n## ${h.titel}\n\n`;
    for (const p of ALLES.filter((x) => x.h === h.titel)) t += `- [${p.t}](${SITE}${p.u}): ${p.k}\n`;
  }
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
