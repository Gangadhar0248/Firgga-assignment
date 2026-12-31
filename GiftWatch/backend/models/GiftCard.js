const mongoose = require('mongoose');

const giftCardSchema = new mongoose.Schema({
  cardName: { type: String, required: [true, 'Card name is required'], trim: true },
  brand: { type: String, required: [true, 'Brand is required'], trim: true },
  amount: { type: Number, required: [true, 'Amount is required'], min: [0.01, 'Amount must be greater than zero'] },
  receivedDate: { type: Date, required: [true, 'Received date is required'] },
  expiryDate: { type: Date, required: [true, 'Expiry date is required'] },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Shopping', 'Food', 'Entertainment', 'Travel', 'Fashion', 'Electronics', 'Other']
  },
  description: { type: String, trim: true, default: '' },
  isUsed: { type: Boolean, default: false },
  usedAt: { type: Date, default: null }
}, { timestamps: true });

// Validate that usedAt is set when isUsed is true
giftCardSchema.pre('validate', function validateUsedDate() {
  if (this.isUsed && !this.usedAt) {
    this.invalidate('usedAt', 'usedAt must be set when isUsed is true');
  }
  if (this.receivedDate && this.expiryDate && this.expiryDate < this.receivedDate) {
    this.invalidate('expiryDate', 'Expiry date cannot be earlier than received date');
  }
});

// Compound index for common queries
giftCardSchema.index({ category: 1, isUsed: 1 });
giftCardSchema.index({ receivedDate: 1, expiryDate: 1 });
giftCardSchema.index({ isUsed: 1 });

module.exports = mongoose.model('GiftCard', giftCardSchema);