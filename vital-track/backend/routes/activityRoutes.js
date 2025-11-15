const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createActivity,
  getActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
  getDashboardStats
} = require('../controllers/activityController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/dashboard', getDashboardStats);

router
  .route('/')
  .get(getActivities)
  .post(
    [
      body('type').notEmpty().withMessage('Activity type is required'),
      body('duration').isNumeric().withMessage('Duration must be a number'),
      body('calories').isNumeric().withMessage('Calories must be a number')
    ],
    createActivity
  );

router
  .route('/:id')
  .get(getActivityById)
  .put(updateActivity)
  .delete(deleteActivity);

module.exports = router;
