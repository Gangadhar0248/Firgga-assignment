const mongoose = require('mongoose');
const GiftCard = require('../models/GiftCard');
const { withExpiryStatus } = require('../utils/expiry');

const normalizeBody = (body) => ({
  cardName: body.cardName?.trim(),
  brand: body.brand?.trim(),
  amount: body.amount,
  receivedDate: body.receivedDate,
  expiryDate: body.expiryDate,
  category: body.category,
  description: body.description?.trim() || ''
});

const validateId = (id) => mongoose.Types.ObjectId.isValid(id);

exports.createGiftCard = async (req, res, next) => {
  try {
    const card = await GiftCard.create(normalizeBody(req.body));
    res.status(201).json({ success: true, data: withExpiryStatus(card), message: 'Gift card added successfully' });
  } catch (error) { next(error); }
};

exports.getGiftCards = async (req, res, next) => {
  try {
    const cards = await GiftCard.find().sort({ createdAt: -1 });
    res.json({ success: true, count: cards.length, data: cards.map((card) => withExpiryStatus(card)) });
  } catch (error) { next(error); }
};

exports.getGiftCard = async (req, res, next) => {
  try {
    if (!validateId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid gift card ID' });
    const card = await GiftCard.findById(req.params.id);
    if (!card) return res.status(404).json({ success: false, message: 'Gift card not found' });
    res.json({ success: true, data: withExpiryStatus(card) });
  } catch (error) { next(error); }
};

exports.updateGiftCard = async (req, res, next) => {
  try {
    if (!validateId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid gift card ID' });
    const card = await GiftCard.findByIdAndUpdate(req.params.id, normalizeBody(req.body), { new: true, runValidators: true });
    if (!card) return res.status(404).json({ success: false, message: 'Gift card not found' });
    res.json({ success: true, data: withExpiryStatus(card), message: 'Gift card updated successfully' });
  } catch (error) { next(error); }
};

exports.deleteGiftCard = async (req, res, next) => {
  try {
    if (!validateId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid gift card ID' });
    const card = await GiftCard.findByIdAndDelete(req.params.id);
    if (!card) return res.status(404).json({ success: false, message: 'Gift card not found' });
    res.json({ success: true, message: 'Gift card deleted successfully' });
  } catch (error) { next(error); }
};

exports.markAsUsed = async (req, res, next) => {
  try {
    if (!validateId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid gift card ID' });

    const card = await GiftCard.findById(req.params.id);
    if (!card) return res.status(404).json({ success: false, message: 'Gift card not found' });
    if (card.isUsed) return res.status(400).json({ success: false, message: 'Card is already marked as used' });

    const updatedCard = await GiftCard.findByIdAndUpdate(
      req.params.id,
      { isUsed: true, usedAt: new Date() },
      { new: true, runValidators: true }
    );
    if (!updatedCard) return res.status(404).json({ success: false, message: 'Gift card not found' });
    res.json({ success: true, data: withExpiryStatus(updatedCard), message: 'Gift card marked as used' });
  } catch (error) { next(error); }
};
