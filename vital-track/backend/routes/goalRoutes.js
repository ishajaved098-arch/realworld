const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createGoal,
  getGoals,
  getGoalById,
  updateGoal,
  deleteGoal,
  addAchievement
} = require('../controllers/goalController');
const { protect } = require('../middleware/auth');

router.use(protect);

router
  .route('/')
  .get(getGoals)
  .post(
    [
      body('type').notEmpty().withMessage('Goal type is required'),
      body('target').isNumeric().withMessage('Target must be a number')
    ],
    createGoal
  );

router
  .route('/:id')
  .get(getGoalById)
  .put(updateGoal)
  .delete(deleteGoal);

router.post('/:id/achievement', addAchievement);

module.exports = router;
