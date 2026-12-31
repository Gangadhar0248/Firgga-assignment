const startOfDay = (value) => {
  const date = new Date(value);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

const remainingDays = (expiryDate, now = new Date()) =>
  Math.round((startOfDay(expiryDate) - startOfDay(now)) / 86400000);

const getExpiryStatus = (giftCard, now = new Date()) => {
  if (giftCard.isUsed) return 'Used';
  const days = remainingDays(giftCard.expiryDate, now);
  if (days < 0) return 'Expired';
  if (days === 0) return 'Expires Today';
  if (days <= 3) return 'Urgent';
  if (days <= 7) return 'Expiring Soon';
  return 'Active';
};

const withExpiryStatus = (giftCard, now = new Date()) => ({
  ...(giftCard.toObject ? giftCard.toObject() : giftCard),
  expiryStatus: getExpiryStatus(giftCard, now)
});

module.exports = { startOfDay, remainingDays, getExpiryStatus, withExpiryStatus };
