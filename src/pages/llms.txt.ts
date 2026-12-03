import { SITE, INL, OPZ } from '../lib/site';
export function GET() {
  let t = `# E-overzicht.nl\n\n> Het handboek voor online Nederland: per dienst de officiële inlog- of opzegpagina en de stappen. Nagelopen december 2026.\n\n## Hoofdstuk 1: Inloggen\n\n`;
  for (const p of INL) t += `- [${p.naam} inloggen](${SITE}/inloggen/${p.slug}/): ${p.kort} Officieel: ${p.url}\n`;
  t += `\n## Hoofdstuk 2: Opzeggen\n\n`;
  for (const p of OPZ) t += `- [${p.naam} opzeggen](${SITE}/opzeggen/${p.slug}/): ${p.kort}\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
