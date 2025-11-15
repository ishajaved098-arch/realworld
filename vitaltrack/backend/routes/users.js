const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

router.put('/profile', auth, userController.updateProfile);
router.put('/password', auth, userController.changePassword);
router.put('/preferences', auth, userController.updatePreferences);

module.exports = router;
