const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Result = require('../models/Result');

// @desc    Get result by ID
router.get('/:id', auth, async (req, res, next) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate('test', 'title type duration')
      .populate('student', 'name email');
    if (!result) {
      return res.status(404).json({ success: false, message: 'Result not found' });
    }
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
});

// @desc    Get results for current student
router.get('/student/me', auth, async (req, res, next) => {
  try {
    const results = await Result.find({ student: req.user.id })
      .populate('test', 'title type duration totalMarks')
      .sort('-createdAt');
    res.json({ success: true, data: results });
  } catch (error) {
    next(error);
  }
});

// @desc    Get results for a specific test (faculty/admin)
router.get('/test/:testId', auth, async (req, res, next) => {
  try {
    const results = await Result.find({ test: req.params.testId })
      .populate('student', 'name email college')
      .sort('-score');
    res.json({ success: true, data: results });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
