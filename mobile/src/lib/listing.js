import { DAYS } from './schedule';

const plain = {
  name: (value) => value.trim(),
  phone: (value) => value.replace(/[\s().-]/g, '').replace(/^(\+44|0044)0?/, '0'),
  address: (value) => value.trim(),
  postcode: (value) => value.replace(/\s/g, '').toUpperCase(),
};

/** Changes to these fields need approval again. Writing the same phone number differently is not a change. */
export const needsApproval = (listing, values) =>
  Object.entries(plain).some(([field, clean]) => clean(listing[field]) !== clean(values[field]));

/** The usual week is filled in, as on the website. */
export const emptyListing = (name) => ({
  name, phone: '', address: '', postcode: '', areas: [], availableDays: DAYS.slice(0, 5), timeSlots: ['Morning', 'Evening'], isAvailable: true,
});
