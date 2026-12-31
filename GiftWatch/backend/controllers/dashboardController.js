const GiftCard = require('../models/GiftCard');
const { startOfDay, remainingDays, getExpiryStatus, withExpiryStatus } = require('../utils/expiry');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const cards = await GiftCard.find();
    const now = new Date();
    let activeCards = 0, expiringSoonCards = 0, urgentCards = 0, expiresTodayCards = 0, expiredCards = 0, usedCards = 0;
    let totalActiveValue = 0, moneyAtRisk = 0;

    const atRiskCards = [];
    cards.forEach((card) => {
      const status = getExpiryStatus(card, now);
      if (status === 'Used') usedCards += 1;
      if (status === 'Active') activeCards += 1;
      if (status === 'Expiring Soon') expiringSoonCards += 1;
      if (status === 'Urgent') urgentCards += 1;
      if (status === 'Expires Today') expiresTodayCards += 1;
      if (status === 'Expired') expiredCards += 1;
      if (!card.isUsed && status !== 'Expired') totalActiveValue += card.amount;

      const days = remainingDays(card.expiryDate, now);
      if (!card.isUsed && days >= 0 && days <= 7) {
        moneyAtRisk += card.amount;
        atRiskCards.push(withExpiryStatus(card, now));
      }
    });

    const recentlyAdded = cards
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 5)
      .map((card) => withExpiryStatus(card, now));

    const expiringCards = cards
      .filter((card) => !card.isUsed && remainingDays(card.expiryDate, now) >= 0 && remainingDays(card.expiryDate, now) <= 30)
      .sort((a, b) => startOfDay(a.expiryDate) - startOfDay(b.expiryDate))
      .slice(0, 5)
      .map((card) => withExpiryStatus(card, now));

    res.json({
      success: true,
      data: {
        totalCards: cards.length,
        activeCards,
        expiringSoonCards,
        urgentCards,
        expiresTodayCards,
        expiredCards,
        usedCards,
        totalActiveValue,
        moneyAtRisk,
        atRiskCardCount: atRiskCards.length,
        recentlyAdded,
        expiringCards,
        atRiskCards
      }
    });
  } catch (error) { next(error); }
};
