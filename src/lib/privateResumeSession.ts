import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const privateResumeSessionMaxAge = 4 * 60 * 60;

export function getPrivateResumeAuthConfig(env = process.env) {
  const password = env.PRIVATE_RESUME_PASSWORD;
  const secret = env.PRIVATE_RESUME_SESSION_SECRET;

  if (!password || !secret || !/^[a-f0-9]{64}$/i.test(secret)) return null;

  // Derive a purpose-specific key. Rotating either credential invalidates existing sessions.
  const signingKey = createHmac('sha256', Buffer.from(secret, 'hex'))
    .update('private-resume-session:v1\0')
    .update(password)
    .digest();

  return { password, signingKey };
}

export function matchesPrivateResumePassword(input: string, expected: string) {
  const hash = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(input), hash(expected));
}

function signature(payload: string, signingKey: Buffer) {
  return createHmac('sha256', signingKey).update(payload).digest();
}

export function issuePrivateResumeSession(signingKey: Buffer, now = Date.now()) {
  const expiresAt = Math.floor(now / 1000) + privateResumeSessionMaxAge;
  const payload = `v1.${expiresAt}.${randomBytes(24).toString('hex')}`;
  return `${payload}.${signature(payload, signingKey).toString('hex')}`;
}

export function verifyPrivateResumeSession(
  token: string | undefined,
  signingKey: Buffer,
  now = Date.now()
) {
  if (!token || token.length > 130) return false;

  const parts = /^(v1\.([1-9]\d{0,11})\.[a-f0-9]{48})\.([a-f0-9]{64})$/.exec(token);
  if (!parts || parts[0] !== token) return false;

  const [, payload, expiresAt, suppliedSignature] = parts;
  const remaining = Number(expiresAt) - Math.floor(now / 1000);
  if (remaining <= 0 || remaining > privateResumeSessionMaxAge) return false;

  return timingSafeEqual(signature(payload, signingKey), Buffer.from(suppliedSignature, 'hex'));
}
