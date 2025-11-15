const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['steps', 'weight', 'workout', 'calories']
  },
  target: {
    type: Number,
    required: true,
    min: 0
  },
  current: {
    type: Number,
    default: 0,
    min: 0
  },
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    default: 'daily'
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  streak: {
    type: Number,
    default: 0
  },
  achievements: [{
    name: String,
    date: Date,
    description: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

goalSchema.index({ user: 1, isActive: 1 });

module.exports = mongoose.model('Goal', goalSchema);
