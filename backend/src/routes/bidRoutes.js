const express = require('express');
const router = express.Router();
const bidController = require('../controllers/bidController');
const auth = require('../middleware/auth');

router.post('/', auth, bidController.placeBid);
router.get('/crop/:cropId', auth, bidController.getCropBids);
router.put('/:id/accept', auth, bidController.acceptBid);

module.exports = router;
