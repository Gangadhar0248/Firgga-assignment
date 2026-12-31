const express = require('express');
const controller = require('../controllers/giftCardController');
const router = express.Router();

router.route('/').post(controller.createGiftCard).get(controller.getGiftCards);
router.route('/:id').get(controller.getGiftCard).put(controller.updateGiftCard).delete(controller.deleteGiftCard);
router.patch('/:id/use', controller.markAsUsed);

module.exports = router;
