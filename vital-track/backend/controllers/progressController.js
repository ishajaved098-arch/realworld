const Activity = require('../models/Activity');
const Goal = require('../models/Goal');

const getWeeklyProgress = async (req, res) => {
  try {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

    const activities = await Activity.find({
      user: req.user._id,
      date: { $gte: weekAgo, $lte: today }
    }).sort({ date: 1 });

    const dailyStats = {};
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekAgo.getTime() + i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      dailyStats[dateStr] = {
        date: dateStr,
        steps: 0,
        calories: 0,
        duration: 0,
        workouts: 0
      };
    }

    activities.forEach(activity => {
      const dateStr = new Date(activity.date).toISOString().split('T')[0];
      if (dailyStats[dateStr]) {
        dailyStats[dateStr].steps += activity.steps || 0;
        dailyStats[dateStr].calories += activity.calories;
        dailyStats[dateStr].duration += activity.duration;
        dailyStats[dateStr].workouts += 1;
      }
    });

    res.json(Object.values(dailyStats));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMonthlyProgress = async (req, res) => {
  try {
    const today = new Date();
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    const activities = await Activity.find({
      user: req.user._id,
      date: { $gte: monthAgo, $lte: today }
    }).sort({ date: 1 });

    const weeklyStats = {};
    
    for (let i = 0; i < 4; i++) {
      const weekStart = new Date(monthAgo.getTime() + i * 7 * 24 * 60 * 60 * 1000);
      const weekKey = `Week ${i + 1}`;
      weeklyStats[weekKey] = {
        week: weekKey,
        steps: 0,
        calories: 0,
        duration: 0,
        workouts: 0
      };
    }

    activities.forEach(activity => {
      const daysDiff = Math.floor((new Date(activity.date) - monthAgo) / (24 * 60 * 60 * 1000));
      const weekIndex = Math.floor(daysDiff / 7);
      const weekKey = `Week ${weekIndex + 1}`;
      
      if (weeklyStats[weekKey]) {
        weeklyStats[weekKey].steps += activity.steps || 0;
        weeklyStats[weekKey].calories += activity.calories;
        weeklyStats[weekKey].duration += activity.duration;
        weeklyStats[weekKey].workouts += 1;
      }
    });

    res.json(Object.values(weeklyStats));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStepTracking = async (req, res) => {
  try {
    const { days = 7 } = req.query;
    const today = new Date();
    const startDate = new Date(today.getTime() - parseInt(days) * 24 * 60 * 60 * 1000);

    const activities = await Activity.find({
      user: req.user._id,
      date: { $gte: startDate, $lte: today }
    }).sort({ date: 1 });

    const stepData = {};
    
    for (let i = 0; i < parseInt(days); i++) {
      const date = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      stepData[dateStr] = {
        date: dateStr,
        steps: 0
      };
    }

    activities.forEach(activity => {
      const dateStr = new Date(activity.date).toISOString().split('T')[0];
      if (stepData[dateStr]) {
        stepData[dateStr].steps += activity.steps || 0;
      }
    });

    res.json(Object.values(stepData));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getWeightTracking = async (req, res) => {
  try {
    const goals = await Goal.find({
      user: req.user._id,
      type: 'weight'
    }).sort({ lastUpdated: 1 });

    const weightData = goals.map(goal => ({
      date: goal.lastUpdated,
      weight: goal.current
    }));

    res.json(weightData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWeeklyProgress,
  getMonthlyProgress,
  getStepTracking,
  getWeightTracking
};
