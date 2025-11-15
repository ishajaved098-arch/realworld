const Activity = require('../models/Activity');
const { validationResult } = require('express-validator');

const createActivity = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { type, duration, calories, steps, distance, date, notes } = req.body;

    const activity = await Activity.create({
      user: req.user._id,
      type,
      duration,
      calories,
      steps,
      distance,
      date,
      notes
    });

    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getActivities = async (req, res) => {
  try {
    const { startDate, endDate, type } = req.query;
    
    let query = { user: req.user._id };
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    
    if (type) {
      query.type = type;
    }

    const activities = await Activity.find(query).sort({ date: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getActivityById = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (activity && activity.user.toString() === req.user._id.toString()) {
      res.json(activity);
    } else {
      res.status(404).json({ message: 'Activity not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (activity && activity.user.toString() === req.user._id.toString()) {
      activity.type = req.body.type || activity.type;
      activity.duration = req.body.duration || activity.duration;
      activity.calories = req.body.calories || activity.calories;
      activity.steps = req.body.steps !== undefined ? req.body.steps : activity.steps;
      activity.distance = req.body.distance !== undefined ? req.body.distance : activity.distance;
      activity.date = req.body.date || activity.date;
      activity.notes = req.body.notes !== undefined ? req.body.notes : activity.notes;

      const updatedActivity = await activity.save();
      res.json(updatedActivity);
    } else {
      res.status(404).json({ message: 'Activity not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (activity && activity.user.toString() === req.user._id.toString()) {
      await Activity.deleteOne({ _id: req.params.id });
      res.json({ message: 'Activity removed' });
    } else {
      res.status(404).json({ message: 'Activity not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayActivities = await Activity.find({
      user: req.user._id,
      date: { $gte: today }
    });

    const totalSteps = todayActivities.reduce((sum, act) => sum + (act.steps || 0), 0);
    const totalCalories = todayActivities.reduce((sum, act) => sum + act.calories, 0);
    const totalMinutes = todayActivities.reduce((sum, act) => sum + act.duration, 0);

    res.json({
      steps: totalSteps,
      calories: totalCalories,
      activeMinutes: totalMinutes,
      workouts: todayActivities.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createActivity,
  getActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
  getDashboardStats
};
