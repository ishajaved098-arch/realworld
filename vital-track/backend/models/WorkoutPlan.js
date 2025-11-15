const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  sets: Number,
  reps: String,
  duration: Number,
  description: String
});

const workoutPlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Workout plan name is required'],
    trim: true
  },
  level: {
    type: String,
    required: [true, 'Level is required'],
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: 1000
  },
  duration: {
    type: String,
    required: true
  },
  daysPerWeek: {
    type: Number,
    min: 1,
    max: 7,
    default: 3
  },
  exercises: [exerciseSchema],
  category: {
    type: String,
    enum: ['strength', 'cardio', 'flexibility', 'mixed'],
    default: 'mixed'
  },
  savedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('WorkoutPlan', workoutPlanSchema);
