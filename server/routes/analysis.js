const express = require('express');
const { uploadImage, analyzeHandwriting, getHistory } = require('../controllers/analysisController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

// All analysis routes require authentication
router.use(requireAuth);

router.post('/upload', uploadImage);
router.post('/analyze', analyzeHandwriting);
router.get('/history', getHistory);

module.exports = router;
