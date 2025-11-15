const express = require('express');
const router = express.Router();
const {
  getWorkoutPlans,
  getWorkoutPlanById,
  saveWorkoutPlan,
  unsaveWorkoutPlan,
  getSavedWorkoutPlans
} = require('../controllers/workoutPlanController');
const { protect } = require('../middleware/auth');

router.get('/', getWorkoutPlans);
router.get('/saved', protect, getSavedWorkoutPlans);
router.get('/:id', getWorkoutPlanById);
router.post('/:id/save', protect, saveWorkoutPlan);
router.delete('/:id/save', protect, unsaveWorkoutPlan);

module.exports = router;
