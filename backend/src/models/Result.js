const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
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
  attempt: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Attempt',
    required: true,
  },
  score: {
    type: Number,
    default: 0,
  },
  totalMarks: {
    type: Number,
    default: 0,
  },
  percentage: {
    type: Number,
    default: 0,
  },
  correct: {
    type: Number,
    default: 0,
  },
  incorrect: {
    type: Number,
    default: 0,
  },
  unattempted: {
    type: Number,
    default: 0,
  },
  accuracy: {
    type: Number,
    default: 0,
  },
  timeTaken: {
    type: Number, // seconds
    default: 0,
  },
  subjectAnalysis: [{
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    subjectName: String,
    correct: Number,
    incorrect: Number,
    unattempted: Number,
    total: Number,
    score: Number,
    maxScore: Number,
    accuracy: Number,
  }],
  topicAnalysis: [{
    topic: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
    topicName: String,
    correct: Number,
    incorrect: Number,
    unattempted: Number,
    total: Number,
    score: Number,
    maxScore: Number,
    accuracy: Number,
  }],
  questionAnalysis: [{
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
    selectedAnswer: mongoose.Schema.Types.Mixed,
    correctAnswer: mongoose.Schema.Types.Mixed,
    isCorrect: Boolean,
    marksObtained: Number,
    timeSpent: Number,
  }],
  rank: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

resultSchema.index({ student: 1, test: 1 });
resultSchema.index({ test: 1, score: -1 });

module.exports = mongoose.model('Result', resultSchema);
