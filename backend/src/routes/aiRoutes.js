const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const auth = require('../middleware/auth');

router.post('/chat', auth, aiController.chatWithAI);
router.post('/detect', auth, aiController.detectDisease);

module.exports = router;
