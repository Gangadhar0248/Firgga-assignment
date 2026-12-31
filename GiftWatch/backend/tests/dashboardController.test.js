jest.mock('../models/GiftCard', () => ({ find: jest.fn() }));

const GiftCard = require('../models/GiftCard');
const { getDashboardStats } = require('../controllers/dashboardController');

const dateAtOffset = (days) => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date;
};

describe('dashboard statistics', () => {
  test('counts Expires Today separately from Urgent and calculates values', async () => {
    const offsets = [20, 5, 2, 0, -5, 15];
    const amounts = [5000, 2000, 1500, 1000, 800, 700];
    const cards = offsets.map((offset, index) => ({
      _id: `card-${index}`,
      cardName: `Card ${index}`,
      amount: amounts[index],
      expiryDate: dateAtOffset(offset),
      receivedDate: dateAtOffset(-20),
      createdAt: dateAtOffset(-index),
      isUsed: index === 5,
      usedAt: index === 5 ? dateAtOffset(0) : null
    }));
    GiftCard.find.mockResolvedValue(cards);
    const response = { json: jest.fn() };
    const next = jest.fn();

    await getDashboardStats({}, response, next);

    expect(next).not.toHaveBeenCalled();
    expect(response.json.mock.calls[0][0].data).toEqual(expect.objectContaining({
      totalCards: 6,
      activeCards: 1,
      expiringSoonCards: 1,
      urgentCards: 1,
      expiresTodayCards: 1,
      expiredCards: 1,
      usedCards: 1,
      totalActiveValue: 9500,
      moneyAtRisk: 4500,
      atRiskCardCount: 3
    }));
  });
});
