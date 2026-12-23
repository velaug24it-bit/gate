const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const Question = require('../models/Question');

// @desc    Get questions with filters
// @route   GET /api/questions
router.get('/', auth, async (req, res, next) => {
  try {
    const { subject, topic, difficulty, type, level, search, page = 1, limit = 20 } = req.query;

    const filter = { isActive: true };
    if (subject) filter.subject = subject;
    if (topic) filter.topic = topic;
    if (difficulty) filter.difficulty = difficulty;
    if (type) filter.type = type;
    if (level) filter.level = parseInt(level);
    if (search) {
      filter.questionText = { $regex: search, $options: 'i' };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Question.countDocuments(filter);

    const questions = await Question.find(filter)
      .populate('subject', 'name')
      .populate('topic', 'name')
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit));

    // For students in practice mode, don't send correct answers
    let data = questions;
    if (req.user.role === 'student' && req.query.mode === 'practice') {
      data = questions.map(q => {
        const obj = q.toObject();
        delete obj.correctAnswer;
        delete obj.explanation;
        return obj;
      });
    }

    res.json({
      success: true,
      data,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single question
router.get('/:id', auth, async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('subject', 'name')
      .populate('topic', 'name');
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }
    res.json({ success: true, data: question });
  } catch (error) {
    next(error);
  }
});

// @desc    Create question
router.post('/', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    req.body.createdBy = req.user.id;
    const question = await Question.create(req.body);
    res.status(201).json({ success: true, data: question });
  } catch (error) {
    next(error);
  }
});

// @desc    Update question
router.put('/:id', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    const question = await Question.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }
    res.json({ success: true, data: question });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete question
router.delete('/:id', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Question deleted' });
  } catch (error) {
    next(error);
  }
});

// @desc    Check answer (practice mode)
router.post('/:id/check', auth, async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    const { answer } = req.body;
    let isCorrect = false;

    if (question.type === 'MCQ') {
      isCorrect = answer === question.correctAnswer;
    } else if (question.type === 'MSQ') {
      const correctArr = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
      const answerArr = Array.isArray(answer) ? answer : [];
      isCorrect = correctArr.length === answerArr.length &&
        correctArr.every(a => answerArr.includes(a));
    } else if (question.type === 'NAT') {
      const correctVal = parseFloat(question.correctAnswer);
      const answerVal = parseFloat(answer);
      isCorrect = Math.abs(correctVal - answerVal) < 0.01;
    }

    // Award XP for correct answers
    if (isCorrect) {
      const User = require('../models/User');
      await User.findByIdAndUpdate(req.user.id, { $inc: { xp: 5 } });
    }

    res.json({
      success: true,
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
