import { INL, OPZ } from '../lib/site';
export function GET() {
  const d = [
    ...INL.map((p) => ({ t: `${p.naam} inloggen`, u: `/inloggen/${p.slug}/`, p: p.par, k: p.kort })),
    ...OPZ.map((p) => ({ t: `${p.naam} opzeggen`, u: `/opzeggen/${p.slug}/`, p: p.par, k: p.kort })),
  ];
  return new Response(JSON.stringify(d), { headers: { 'Content-Type': 'application/json' } });
}
