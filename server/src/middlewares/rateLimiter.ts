import rateLimit from 'express-rate-limit';

const createLimiter = (windowMs: number, max: number, message: string) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      status: 'fail',
      message
    }
  });

/** Limit statement uploads & PDF unlock attempts to prevent brute-force and quota abuse. */
export const statementUploadLimiter = createLimiter(
  15 * 60 * 1000,
  10,
  'Too many statement upload attempts. Please wait 15 minutes before trying again.'
);

/** Limit AI chat and insight generation requests. */
export const aiLimiter = createLimiter(
  15 * 60 * 1000,
  30,
  'Too many AI requests. Please slow down and try again shortly.'
);

/** Limit email report dispatches to protect transactional email quota. */
export const reportLimiter = createLimiter(
  15 * 60 * 1000,
  10,
  'Too many report requests. Please try again later.'
);
