let warnedDevFallback = false;

/**
 * Resolves the JWT signing/verification secret.
 * Fails fast in production if JWT_SECRET is missing or empty.
 */
export const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET?.trim();
  if (secret) {
    return secret;
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error('FATAL: JWT_SECRET environment variable must be set in production.');
  }

  if (!warnedDevFallback) {
    warnedDevFallback = true;
    console.warn('[Security] JWT_SECRET is not set. Using ephemeral development fallback secret.');
  }
  return 'dev_only_jwt_secret_do_not_use_in_production';
};
