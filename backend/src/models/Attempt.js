const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  test: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Test',
    required: true,
  },
  answers: [{
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
    },
    selectedAnswer: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    timeSpent: {
      type: Number, // seconds
      default: 0,
    },
    isMarked: {
      type: Boolean,
      default: false,
    },
    isVisited: {
      type: Boolean,
      default: false,
    },
  }],
  startedAt: {
    type: Date,
    default: Date.now,
  },
  submittedAt: {
    type: Date,
  },
  timeTaken: {
    type: Number, // seconds
    default: 0,
  },
  status: {
    type: String,
    enum: ['in_progress', 'submitted', 'timed_out', 'abandoned'],
    default: 'in_progress',
  },
  autoSavedAt: {
    type: Date,
  },
}, {
  timestamps: true,
});

attemptSchema.index({ student: 1, test: 1 });
attemptSchema.index({ student: 1, status: 1 });

module.exports = mongoose.model('Attempt', attemptSchema);
