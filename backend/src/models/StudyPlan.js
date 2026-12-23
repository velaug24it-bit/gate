const mongoose = require('mongoose');

const studyPlanSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  targetDate: {
    type: Date,
    required: true,
  },
  hoursPerDay: {
    type: Number,
    default: 4,
  },
  currentLevel: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner',
  },
  plan: [{
    week: Number,
    days: [{
      day: String,
      subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
      subjectName: String,
      topic: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
      topicName: String,
      hours: Number,
      isCompleted: { type: Boolean, default: false },
    }],
  }],
  progress: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('StudyPlan', studyPlanSchema);
