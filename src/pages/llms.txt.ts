import { SITES } from '../lib/sites';
export function GET() {
  let t = `# E-overzicht.nl\n\n> Startpunt van de e-sites van Imezo: uitleg over e-mail en accounts, programma's downloaden, datums en verjaardagen.\n\n`;
  for (const s of SITES) {
    t += `## ${s.naam} (${s.url}/)\n\n${s.intro}\n\n`;
    for (const p of s.populair) t += `- [${p.label}](${s.url}${p.href})\n`;
    t += '\n';
  }
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
