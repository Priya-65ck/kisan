const express = require('express');
const router = express.Router();
const cropController = require('../controllers/cropController');
const auth = require('../middleware/auth');

router.post('/', auth, cropController.addCrop);
router.get('/', cropController.getAllCrops);
router.get('/my-crops', auth, cropController.getFarmerCrops);
router.get('/:id', cropController.getCropById);

module.exports = router;
