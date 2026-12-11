import { cookies } from 'next/headers';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import {
  getPrivateResumeAuthConfig,
  issuePrivateResumeSession,
  matchesPrivateResumePassword,
  privateResumeSessionMaxAge,
  verifyPrivateResumeSession,
} from './privateResumeSession';

export const privateResumeCookieName = 'private_resume_access';
export const noIndexHeaderValue = 'noindex, nofollow, noarchive';

export function isPrivateAuthConfigured() {
  return getPrivateResumeAuthConfig() !== null;
}

function hasValidSession(token?: string) {
  const config = getPrivateResumeAuthConfig();
  return config !== null && verifyPrivateResumeSession(token, config.signingKey);
}

export async function hasPrivateResumeAccess() {
  const cookieStore = await cookies();
  return hasValidSession(cookieStore.get(privateResumeCookieName)?.value);
}

export function requestHasPrivateResumeAccess(request: NextRequest) {
  return hasValidSession(request.cookies.get(privateResumeCookieName)?.value);
}

export function createNoIndexHeaders(headers?: HeadersInit) {
  const nextHeaders = new Headers(headers);
  nextHeaders.set('X-Robots-Tag', noIndexHeaderValue);
  nextHeaders.set('Cache-Control', 'no-store');
  return nextHeaders;
}

export function privateJson(
  body: unknown,
  init?: ResponseInit & {
    status?: number;
  }
) {
  return NextResponse.json(body, {
    ...init,
    headers: createNoIndexHeaders(init?.headers),
  });
}

export function unauthorizedPrivateJson() {
  return privateJson({ error: 'Unauthorized' }, { status: 401 });
}

export function setPrivateAccessCookie(response: NextResponse, password: unknown) {
  const config = getPrivateResumeAuthConfig();
  if (
    !config ||
    typeof password !== 'string' ||
    !password ||
    !matchesPrivateResumePassword(password, config.password)
  ) {
    return false;
  }

  response.cookies.set(privateResumeCookieName, issuePrivateResumeSession(config.signingKey), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: privateResumeSessionMaxAge,
  });
  return true;
}
