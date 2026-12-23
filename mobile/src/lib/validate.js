import { ApiError } from './errors';

// The same rules as on the server. Checked here first because failed sign-ups count towards a limit.
const rules = {
  name: (value) => value.trim().length >= 2 || 'Enter your name.',
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) || 'Enter a valid email address.',
  code: (value) => /^\d{6}$/.test(value) || 'Enter the 6-digit code.',
  currentPassword: (value) => value.length > 0 || 'Enter your password.',
  newPassword: (value) =>
    (value.length >= 8 && value.length <= 72 && /\p{L}/u.test(value) && /\d/.test(value))
    || 'Use 8 to 72 characters with at least one letter and one number.',
};

/** check({ password: ['newPassword', value] }) throws the same error as the server would. */
export function check(fields) {
  const details = Object.entries(fields)
    .map(([path, [rule, value]]) => ({ path, message: rules[rule](value) }))
    .filter(({ message }) => message !== true);
  if (details.length) throw new ApiError(400, 'VALIDATION_ERROR', 'Please check the highlighted fields.', details);
}
