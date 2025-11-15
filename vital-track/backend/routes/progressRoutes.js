const express = require('express');
const router = express.Router();
const {
  getWeeklyProgress,
  getMonthlyProgress,
  getStepTracking,
  getWeightTracking
} = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/weekly', getWeeklyProgress);
router.get('/monthly', getMonthlyProgress);
router.get('/steps', getStepTracking);
router.get('/weight', getWeightTracking);

module.exports = router;
