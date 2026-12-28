export const validateString = (
  value: unknown,
  maxLength: number
): value is string =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  value.length <= maxLength;

// Deliberately simple: one address, no separators or angle brackets, so the
// value is safe to use as Reply-To. Real verification is replying to it.
const EMAIL = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:".]{2,}$/;

export const isEmail = (value: unknown): value is string =>
  validateString(value, 250) && EMAIL.test(value);
