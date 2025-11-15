const Activity = require('../models/Activity');

exports.createActivity = async (req, res) => {
  try {
    const { type, duration, calories, steps, distance, date, notes } = req.body;

    const activity = new Activity({
      user: req.userId,
      type,
      duration,
      calories,
      steps,
      distance,
      date: date || Date.now(),
      notes
    });

    await activity.save();
    res.status(201).json(activity);
  } catch (error) {
    console.error('Create activity error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getActivities = async (req, res) => {
  try {
    const { startDate, endDate, type } = req.query;
    
    let query = { user: req.userId };
    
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
    console.error('Get activities error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getActivity = async (req, res) => {
  try {
    const activity = await Activity.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    res.json(activity);
  } catch (error) {
    console.error('Get activity error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateActivity = async (req, res) => {
  try {
    const { type, duration, calories, steps, distance, date, notes } = req.body;

    let activity = await Activity.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    if (type) activity.type = type;
    if (duration) activity.duration = duration;
    if (calories) activity.calories = calories;
    if (steps !== undefined) activity.steps = steps;
    if (distance !== undefined) activity.distance = distance;
    if (date) activity.date = date;
    if (notes !== undefined) activity.notes = notes;

    await activity.save();
    res.json(activity);
  } catch (error) {
    console.error('Update activity error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    res.json({ message: 'Activity deleted successfully' });
  } catch (error) {
    console.error('Delete activity error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const activities = await Activity.find({
      user: req.userId,
      date: { $gte: today }
    });

    const stats = {
      steps: activities.reduce((sum, act) => sum + (act.steps || 0), 0),
      calories: activities.reduce((sum, act) => sum + act.calories, 0),
      activeMinutes: activities.reduce((sum, act) => sum + act.duration, 0),
      workouts: activities.length
    };

    res.json(stats);
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
