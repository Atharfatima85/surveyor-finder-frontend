/** status 0 means that no answer arrived. details lists problems with single fields: [{ path, message }]. */
export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const isOffline = (error) => error instanceof ApiError && error.code === 'NETWORK';

export const messageOf = (error) =>
  (error instanceof ApiError ? error.message : 'Something went wrong. Please try again.');

/** { email: 'Enter a valid email address.' } from an answer of the server. "areas.0" belongs to "areas". */
export function fieldErrorsOf(error) {
  const fields = {};
  if (Array.isArray(error?.details)) {
    for (const { path, message } of error.details) fields[path.split('.')[0]] ??= message;
  }
  return fields;
}
