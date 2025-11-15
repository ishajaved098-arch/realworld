const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');
const auth = require('../middleware/auth');

router.post('/', auth, activityController.createActivity);
router.get('/', auth, activityController.getActivities);
router.get('/stats', auth, activityController.getDashboardStats);
router.get('/:id', auth, activityController.getActivity);
router.put('/:id', auth, activityController.updateActivity);
router.delete('/:id', auth, activityController.deleteActivity);

module.exports = router;
