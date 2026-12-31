export const startOfDay = (value) => {
  const date = new Date(value);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

export const remainingDays = (expiryDate) =>
  Math.round((startOfDay(expiryDate) - startOfDay(new Date())) / 86400000);

export const getExpiryStatus = (card) => {
  if (card.isUsed) return 'Used';
  const days = remainingDays(card.expiryDate);
  if (days < 0) return 'Expired';
  if (days === 0) return 'Expires Today';
  if (days <= 3) return 'Urgent';
  if (days <= 7) return 'Expiring Soon';
  return 'Active';
};

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export const formatDate = (value) =>
  value ? new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value)) : '-';
