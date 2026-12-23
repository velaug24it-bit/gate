const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Test title is required'],
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    enum: ['practice', 'topic', 'subject', 'level', 'mock', 'gate_simulation'],
    required: [true, 'Test type is required'],
  },
  subjects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
  }],
  topics: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Topic',
  }],
  questions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
  }],
  duration: {
    type: Number, // in minutes
    required: [true, 'Duration is required'],
  },
  totalMarks: {
    type: Number,
    default: 0,
  },
  negativeMarking: {
    type: Boolean,
    default: true,
  },
  passingPercentage: {
    type: Number,
    default: 0,
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard', 'mixed'],
    default: 'mixed',
  },
  startTime: {
    type: Date,
  },
  endTime: {
    type: Date,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  maxAttempts: {
    type: Number,
    default: 1,
  },
  shuffleQuestions: {
    type: Boolean,
    default: false,
  },
  showResult: {
    type: Boolean,
    default: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Test', testSchema);
