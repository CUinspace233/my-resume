import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import test from 'node:test';
import {
  getPrivateResumeAuthConfig,
  issuePrivateResumeSession,
  matchesPrivateResumePassword,
  privateResumeSessionMaxAge,
  verifyPrivateResumeSession,
} from '../src/lib/privateResumeSession.ts';

const env = {
  PRIVATE_RESUME_PASSWORD: 'local-test-password',
  PRIVATE_RESUME_SESSION_SECRET: randomBytes(32).toString('hex'),
};
const { signingKey } = getPrivateResumeAuthConfig(env);
const now = 1_800_000_000_000;

test('requires a password and a valid signing key', () => {
  assert.equal(getPrivateResumeAuthConfig({}), null);
  assert.equal(getPrivateResumeAuthConfig({ ...env, PRIVATE_RESUME_PASSWORD: '' }), null);
  assert.equal(
    getPrivateResumeAuthConfig({ ...env, PRIVATE_RESUME_SESSION_SECRET: 'invalid' }),
    null
  );
});

test('checks the configured password', () => {
  assert.equal(
    matchesPrivateResumePassword(env.PRIVATE_RESUME_PASSWORD, env.PRIVATE_RESUME_PASSWORD),
    true
  );
  assert.equal(matchesPrivateResumePassword('different', env.PRIVATE_RESUME_PASSWORD), false);
});

test('issues distinct sessions and enforces expiry on the server', () => {
  const token = issuePrivateResumeSession(signingKey, now);
  assert.notEqual(token, issuePrivateResumeSession(signingKey, now));
  assert.equal(verifyPrivateResumeSession(token, signingKey, now), true);
  const expiresAt = now + privateResumeSessionMaxAge * 1000;
  assert.equal(verifyPrivateResumeSession(token, signingKey, expiresAt - 1), true);
  assert.equal(verifyPrivateResumeSession(token, signingKey, expiresAt), false);
});

test('rejects absent, malformed, and modified sessions', () => {
  const token = issuePrivateResumeSession(signingKey, now);
  const modified = token.slice(0, -1) + (token.endsWith('0') ? '1' : '0');
  for (const value of [undefined, '', 'invalid', token + '\n', modified]) {
    assert.equal(verifyPrivateResumeSession(value, signingKey, now), false);
  }
});

test('rotating either credential invalidates earlier sessions', () => {
  const token = issuePrivateResumeSession(signingKey, now);
  for (const rotated of [
    { ...env, PRIVATE_RESUME_PASSWORD: 'rotated' },
    { ...env, PRIVATE_RESUME_SESSION_SECRET: randomBytes(32).toString('hex') },
  ]) {
    assert.equal(
      verifyPrivateResumeSession(token, getPrivateResumeAuthConfig(rotated).signingKey, now),
      false
    );
  }
});
