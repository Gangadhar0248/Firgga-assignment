const { getExpiryStatus, remainingDays } = require('../utils/expiry');

describe('expiry date boundaries', () => {
  const now = new Date('2026-12-31T12:00:00');

  test('returns Active after 7 days', () => {
    expect(getExpiryStatus({ isUsed: false, expiryDate: new Date('2027-01-08T12:00:00') }, now)).toBe('Active');
  });

  test('returns Expiring Soon at 7 days', () => {
    expect(getExpiryStatus({ isUsed: false, expiryDate: new Date('2027-01-07T12:00:00') }, now)).toBe('Expiring Soon');
  });

  test('returns Expiring Soon at 4 days', () => {
    expect(getExpiryStatus({ isUsed: false, expiryDate: new Date('2027-01-04T12:00:00') }, now)).toBe('Expiring Soon');
  });

  test('returns Urgent at 3 days', () => {
    expect(getExpiryStatus({ isUsed: false, expiryDate: new Date('2027-01-03T12:00:00') }, now)).toBe('Urgent');
  });

  test('returns Expires Today at zero days', () => {
    expect(getExpiryStatus({ isUsed: false, expiryDate: new Date('2026-12-31T12:00:00') }, now)).toBe('Expires Today');
  });

  test('returns Expired before today', () => {
    expect(getExpiryStatus({ isUsed: false, expiryDate: new Date('2026-12-30T12:00:00') }, now)).toBe('Expired');
  });

  test('used status overrides expiry', () => {
    expect(getExpiryStatus({ isUsed: true, expiryDate: new Date('2026-12-30T12:00:00') }, now)).toBe('Used');
  });

  test('uses date-only day difference', () => {
    expect(remainingDays(new Date('2027-01-01T23:00:00'), now)).toBe(1);
  });
});
