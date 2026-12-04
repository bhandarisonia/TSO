import crypto from 'node:crypto';

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function getSigningSecret() {
  const secret = process.env.ADMIN_TOKEN_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error('ADMIN_TOKEN_SECRET is not configured.');
  }
  return secret;
}

export function verifyAdminCredentials(email, password) {
  const configuredEmail = process.env.ADMIN_EMAIL;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredEmail || !configuredPassword) {
    const err = new Error('Admin credentials are not configured on the server.');
    err.statusCode = 503;
    throw err;
  }

  const normalizedInputEmail = String(email || '').trim().toLowerCase();
  const normalizedConfiguredEmail = configuredEmail.trim().toLowerCase();
  return (
    safeEqual(normalizedInputEmail, normalizedConfiguredEmail) &&
    safeEqual(String(password || ''), configuredPassword)
  );
}

export function createAdminToken(email) {
  const secret = getSigningSecret();
  const payload = {
    email: String(email || '').trim().toLowerCase(),
    role: 'admin',
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return null;
  }
  const [encodedPayload, signature] = token.split('.');
  if (!encodedPayload || !signature) {
    return null;
  }

  try {
    const secret = getSigningSecret();
    const expectedSig = crypto
      .createHmac('sha256', secret)
      .update(encodedPayload)
      .digest('base64url');
    if (!safeEqual(signature, expectedSig)) {
      return null;
    }

    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (!parsed || parsed.role !== 'admin' || !parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
