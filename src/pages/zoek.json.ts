import { ALLES } from '../lib/site';
export function GET() {
  return new Response(JSON.stringify(ALLES.map(({ t, u, k }) => ({ t, u, k }))), { headers: { 'Content-Type': 'application/json' } });
}
