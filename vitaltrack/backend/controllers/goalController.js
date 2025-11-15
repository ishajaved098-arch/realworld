const Goal = require('../models/Goal');

exports.createGoal = async (req, res) => {
  try {
    const { type, target, period, endDate } = req.body;

    const goal = new Goal({
      user: req.userId,
      type,
      target,
      period,
      endDate
    });

    await goal.save();
    res.status(201).json(goal);
  } catch (error) {
    console.error('Create goal error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getGoals = async (req, res) => {
  try {
    const { isActive } = req.query;
    
    let query = { user: req.userId };
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const goals = await Goal.find(query).sort({ createdAt: -1 });
    res.json(goals);
  } catch (error) {
    console.error('Get goals error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateGoal = async (req, res) => {
  try {
    const { target, current, isActive, streak } = req.body;

    let goal = await Goal.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    if (target !== undefined) goal.target = target;
    if (current !== undefined) goal.current = current;
    if (isActive !== undefined) goal.isActive = isActive;
    if (streak !== undefined) goal.streak = streak;

    await goal.save();
    res.json(goal);
  } catch (error) {
    console.error('Update goal error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    res.json({ message: 'Goal deleted successfully' });
  } catch (error) {
    console.error('Delete goal error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.addAchievement = async (req, res) => {
  try {
    const { name, description } = req.body;

    const goal = await Goal.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!goal) {
      return res.status(404).json({ message: 'Goal not found' });
    }

    goal.achievements.push({
      name,
      description,
      date: Date.now()
    });

    await goal.save();
    res.json(goal);
  } catch (error) {
    console.error('Add achievement error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
