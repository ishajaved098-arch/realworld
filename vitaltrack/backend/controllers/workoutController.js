const WorkoutPlan = require('../models/WorkoutPlan');

exports.getWorkoutPlans = async (req, res) => {
  try {
    const { level } = req.query;
    
    let query = {};
    if (level) {
      query.level = level;
    }

    const plans = await WorkoutPlan.find(query).sort({ createdAt: -1 });
    res.json(plans);
  } catch (error) {
    console.error('Get workout plans error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getWorkoutPlan = async (req, res) => {
  try {
    const plan = await WorkoutPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({ message: 'Workout plan not found' });
    }

    res.json(plan);
  } catch (error) {
    console.error('Get workout plan error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.saveWorkoutPlan = async (req, res) => {
  try {
    const plan = await WorkoutPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({ message: 'Workout plan not found' });
    }

    if (!plan.savedBy.includes(req.userId)) {
      plan.savedBy.push(req.userId);
      await plan.save();
    }

    res.json({ message: 'Workout plan saved successfully', plan });
  } catch (error) {
    console.error('Save workout plan error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.unsaveWorkoutPlan = async (req, res) => {
  try {
    const plan = await WorkoutPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({ message: 'Workout plan not found' });
    }

    plan.savedBy = plan.savedBy.filter(id => id.toString() !== req.userId);
    await plan.save();

    res.json({ message: 'Workout plan unsaved successfully' });
  } catch (error) {
    console.error('Unsave workout plan error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getSavedWorkoutPlans = async (req, res) => {
  try {
    const plans = await WorkoutPlan.find({ savedBy: req.userId });
    res.json(plans);
  } catch (error) {
    console.error('Get saved workout plans error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
