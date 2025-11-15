const Goal = require('../models/Goal');
const { validationResult } = require('express-validator');

const createGoal = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { type, target, period, deadline } = req.body;

    const goal = await Goal.create({
      user: req.user._id,
      type,
      target,
      period,
      deadline
    });

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getGoals = async (req, res) => {
  try {
    const { isActive } = req.query;
    
    let query = { user: req.user._id };
    
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const goals = await Goal.find(query).sort({ createdAt: -1 });
    res.json(goals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getGoalById = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (goal && goal.user.toString() === req.user._id.toString()) {
      res.json(goal);
    } else {
      res.status(404).json({ message: 'Goal not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (goal && goal.user.toString() === req.user._id.toString()) {
      goal.type = req.body.type || goal.type;
      goal.target = req.body.target !== undefined ? req.body.target : goal.target;
      goal.current = req.body.current !== undefined ? req.body.current : goal.current;
      goal.period = req.body.period || goal.period;
      goal.deadline = req.body.deadline || goal.deadline;
      goal.streak = req.body.streak !== undefined ? req.body.streak : goal.streak;
      goal.isActive = req.body.isActive !== undefined ? req.body.isActive : goal.isActive;
      goal.lastUpdated = Date.now();

      const updatedGoal = await goal.save();
      res.json(updatedGoal);
    } else {
      res.status(404).json({ message: 'Goal not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (goal && goal.user.toString() === req.user._id.toString()) {
      await Goal.deleteOne({ _id: req.params.id });
      res.json({ message: 'Goal removed' });
    } else {
      res.status(404).json({ message: 'Goal not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addAchievement = async (req, res) => {
  try {
    const { name } = req.body;
    const goal = await Goal.findById(req.params.id);

    if (goal && goal.user.toString() === req.user._id.toString()) {
      goal.achievements.push({ name });
      await goal.save();
      res.json(goal);
    } else {
      res.status(404).json({ message: 'Goal not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createGoal,
  getGoals,
  getGoalById,
  updateGoal,
  deleteGoal,
  addAchievement
};
