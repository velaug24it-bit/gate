const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: [true, 'Subject is required'],
  },
  topic: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Topic',
    required: [true, 'Topic is required'],
  },
  level: {
    type: Number,
    min: 1,
    max: 5,
    default: 1,
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium',
  },
  type: {
    type: String,
    enum: ['MCQ', 'MSQ', 'NAT'],
    required: [true, 'Question type is required'],
  },
  questionText: {
    type: String,
    required: [true, 'Question text is required'],
  },
  options: [{
    id: String,
    text: String,
  }],
  correctAnswer: {
    type: mongoose.Schema.Types.Mixed,
    required: [true, 'Correct answer is required'],
    // For MCQ: string (option id), MSQ: array of option ids, NAT: number or range
  },
  explanation: {
    type: String,
    default: '',
  },
  marks: {
    type: Number,
    default: 1,
  },
  negativeMarks: {
    type: Number,
    default: 0,
  },
  tags: [{
    type: String,
    trim: true,
  }],
  attachmentUrl: {
    type: String,
    default: '',
  },
  attachmentName: {
    type: String,
    default: '',
  },
  gateYear: {
    type: String,
    default: '',
  },
  isActive: {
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

questionSchema.index({ subject: 1, topic: 1, difficulty: 1, type: 1 });

module.exports = mongoose.model('Question', questionSchema);
