import { buildLlmsFullTxt } from '@/lib/llmsText';

export const dynamic = 'force-static';

export async function GET() {
  return new Response(await buildLlmsFullTxt(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
