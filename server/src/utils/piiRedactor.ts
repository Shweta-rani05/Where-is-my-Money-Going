/**
 * Redacts common Personally Identifiable Information (PII) from extracted
 * bank statement text before sending it to external LLM providers.
 */
export const redactStatementPII = (rawText: string): string => {
  return rawText
    // Email addresses
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[REDACTED_EMAIL]')
    // Indian PAN (e.g. ABCDE1234F)
    .replace(/\b[A-Z]{5}[0-9]{4}[A-Z]\b/g, '[REDACTED_PAN]')
    // US SSN (e.g. 123-45-6789)
    .replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[REDACTED_SSN]')
    // 12-digit Aadhaar-style IDs (e.g. 1234 5678 9012 or 1234-5678-9012)
    .replace(/\b\d{4}[\s-]\d{4}[\s-]\d{4}\b/g, '[REDACTED_ID]')
    // Phone numbers (e.g. +91 9876543210, +1-555-123-4567, or 10-digit mobile numbers starting 6-9)
    .replace(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}|\b[6-9]\d{9}\b)/g, '[REDACTED_PHONE]')
    // Bank account / card numbers (9 to 18 contiguous or space/dash-grouped digits, not decimals)
    .replace(/(?<![\d.,])\b\d{9,18}\b(?![\d.])/g, '[REDACTED_ACCOUNT]')
    // Masked card/account numbers like XXXX1234 or ****1234
    .replace(/\b[Xx*]{4,12}\d{4}\b/g, '[REDACTED_ACCOUNT]');
};
