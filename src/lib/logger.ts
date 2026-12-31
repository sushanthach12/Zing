const SENSITIVE_KEY = /password|secret|token|cookie|authorization|email/i;

const redact = (value: unknown): unknown => {
  if (value instanceof Error) {
    return { name: value.name, message: value.message };
  }
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        SENSITIVE_KEY.test(key) ? "[redacted]" : redact(entry),
      ]),
    );
  }
  return value;
};

/** Structured logging with sensitive fields removed. */
export const logger = {
  error: (message: string, details: Record<string, unknown> = {}) => {
    // eslint-disable-next-line no-console -- the one place allowed to log
    console.error(
      JSON.stringify({ level: "error", message, details: redact(details) }),
    );
  },
};
