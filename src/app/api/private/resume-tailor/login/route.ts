import type { NextRequest } from 'next/server';
import {
  isPrivateAuthConfigured,
  privateJson,
  requestHasPrivateResumeAccess,
  setPrivateAccessCookie,
} from '@/lib/privateAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  return privateJson({
    passwordConfigured: isPrivateAuthConfigured(),
    hasAccess: requestHasPrivateResumeAccess(request),
  });
}

export async function POST(request: NextRequest) {
  if (!isPrivateAuthConfigured()) {
    return privateJson(
      { error: 'Private resume authentication is not configured' },
      { status: 503 }
    );
  }

  const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
  const response = privateJson({ ok: true });
  if (!setPrivateAccessCookie(response, body?.password)) {
    return privateJson({ error: 'Invalid password' }, { status: 401 });
  }

  return response;
}
