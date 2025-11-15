const WorkoutPlan = require('../models/WorkoutPlan');

const getWorkoutPlans = async (req, res) => {
  try {
    const { level, category } = req.query;
    
    let query = {};
    
    if (level) {
      query.level = level;
    }
    
    if (category) {
      query.category = category;
    }

    const plans = await WorkoutPlan.find(query).sort({ createdAt: -1 });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getWorkoutPlanById = async (req, res) => {
  try {
    const plan = await WorkoutPlan.findById(req.params.id);

    if (plan) {
      res.json(plan);
    } else {
      res.status(404).json({ message: 'Workout plan not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const saveWorkoutPlan = async (req, res) => {
  try {
    const plan = await WorkoutPlan.findById(req.params.id);

    if (plan) {
      if (!plan.savedBy.includes(req.user._id)) {
        plan.savedBy.push(req.user._id);
        await plan.save();
      }
      res.json({ message: 'Workout plan saved' });
    } else {
      res.status(404).json({ message: 'Workout plan not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const unsaveWorkoutPlan = async (req, res) => {
  try {
    const plan = await WorkoutPlan.findById(req.params.id);

    if (plan) {
      plan.savedBy = plan.savedBy.filter(
        userId => userId.toString() !== req.user._id.toString()
      );
      await plan.save();
      res.json({ message: 'Workout plan unsaved' });
    } else {
      res.status(404).json({ message: 'Workout plan not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSavedWorkoutPlans = async (req, res) => {
  try {
    const plans = await WorkoutPlan.find({ savedBy: req.user._id });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWorkoutPlans,
  getWorkoutPlanById,
  saveWorkoutPlan,
  unsaveWorkoutPlan,
  getSavedWorkoutPlans
};
