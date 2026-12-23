const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const Test = require('../models/Test');
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');

const toObjectIds = (ids = []) =>
  ids
    .filter((id) => mongoose.Types.ObjectId.isValid(id))
    .map((id) => new mongoose.Types.ObjectId(id));

// @desc    Get all tests
router.get('/', auth, async (req, res, next) => {
  try {
    const { type, subject, status } = req.query;
    const filter = {};

    if (req.user.role === 'student') {
      filter.isPublished = true;
    }
    if (type) filter.type = type;
    if (subject) filter.subjects = subject;

    let tests = await Test.find(filter)
      .populate('subjects', 'name color')
      .populate('createdBy', 'name')
      .sort('-createdAt');

    // For students, add attempt info
    if (req.user.role === 'student') {
      tests = await Promise.all(
        tests.map(async (test) => {
          const attempt = await Attempt.findOne({
            student: req.user.id,
            test: test._id,
          }).sort('-createdAt');

          return {
            ...test.toObject(),
            questionsCount: test.questions.length,
            attempt: attempt ? {
              id: attempt._id,
              status: attempt.status,
              submittedAt: attempt.submittedAt,
            } : null,
          };
        })
      );
    }

    res.json({ success: true, data: tests });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single test
router.get('/:id', auth, async (req, res, next) => {
  try {
    const test = await Test.findById(req.params.id)
      .populate('subjects', 'name color')
      .populate('topics', 'name')
      .populate('questions')
      .populate('createdBy', 'name');

    if (!test) {
      return res.status(404).json({ success: false, message: 'Test not found' });
    }

    res.json({ success: true, data: test });
  } catch (error) {
    next(error);
  }
});

// @desc    Generate a custom mock test with customizable question count for students
// @route   POST /api/tests/custom-generate
router.post('/custom-generate', auth, async (req, res, next) => {
  try {
    const {
      title,
      questionCount = 15,
      subjects = [],
      topics = [],
      difficulty = 'mixed',
      duration,
      negativeMarking = true,
    } = req.body;

    const count = Math.max(5, Math.min(100, parseInt(questionCount) || 15));
    const filter = { isActive: true };

    if (subjects && subjects.length > 0) {
      filter.subject = { $in: toObjectIds(subjects) };
    }
    if (topics && topics.length > 0) {
      filter.topic = { $in: toObjectIds(topics) };
    }
    if (difficulty && difficulty !== 'mixed') {
      filter.difficulty = difficulty;
    }

    // Pull matching questions
    let questions = await Question.aggregate([
      { $match: filter },
      { $sample: { size: count } },
    ]);

    // If not enough questions with specific filter, supplement with general questions
    if (questions.length < count) {
      const remainingCount = count - questions.length;
      const existingIds = questions.map(q => q._id);
      const supplemental = await Question.aggregate([
        { $match: { _id: { $nin: existingIds }, isActive: true } },
        { $sample: { size: remainingCount } },
      ]);
      questions = [...questions, ...supplemental];
    }

    if (questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No questions available matching your selected subjects/difficulty.',
      });
    }

    const calculatedDuration = duration ? parseInt(duration) : Math.round(questions.length * 2.5);
    const totalMarks = questions.reduce((sum, q) => sum + (q.marks || 1), 0);

    const test = await Test.create({
      title: title || `Custom Mock Test (${questions.length} Questions)`,
      description: `Personalized practice test with ${questions.length} questions. Time allowed: ${calculatedDuration} minutes.`,
      type: 'practice',
      subjects: subjects.length > 0 ? subjects : questions.map(q => q.subject).filter(Boolean),
      questions: questions.map(q => q._id),
      duration: calculatedDuration,
      totalMarks,
      negativeMarking: Boolean(negativeMarking),
      isPublished: true,
      shuffleQuestions: true,
      createdBy: req.user.id,
    });

    res.status(201).json({ success: true, data: test });
  } catch (error) {
    next(error);
  }
});

// @desc    Customize an existing test with increased or adjusted question count
// @route   POST /api/tests/:id/customize
router.post('/:id/customize', auth, async (req, res, next) => {
  try {
    const originalTest = await Test.findById(req.params.id);
    if (!originalTest) {
      return res.status(404).json({ success: false, message: 'Original test not found' });
    }

    const { questionCount, duration } = req.body;
    const count = Math.max(5, Math.min(100, parseInt(questionCount) || originalTest.questions.length));

    let questions = [];
    // If requesting more questions than original test, pull extra from subjects
    if (count > originalTest.questions.length) {
      const extraCount = count - originalTest.questions.length;
      const extraQuestions = await Question.aggregate([
        {
          $match: {
            _id: { $nin: originalTest.questions },
            subject: { $in: toObjectIds(originalTest.subjects.map(String)) },
            isActive: true,
          }
        },
        { $sample: { size: extraCount } },
      ]);

      // If still need more, sample from all active questions
      if (extraQuestions.length < extraCount) {
        const moreNeeded = extraCount - extraQuestions.length;
        const usedIds = [...originalTest.questions, ...extraQuestions.map(q => q._id)];
        const moreExtra = await Question.aggregate([
          { $match: { _id: { $nin: usedIds }, isActive: true } },
          { $sample: { size: moreNeeded } },
        ]);
        questions = [...originalTest.questions, ...extraQuestions.map(q => q._id), ...moreExtra.map(q => q._id)];
      } else {
        questions = [...originalTest.questions, ...extraQuestions.map(q => q._id)];
      }
    } else {
      // Sub-sample to requested count
      questions = originalTest.questions.slice(0, count);
    }

    const calculatedDuration = duration ? parseInt(duration) : Math.round(questions.length * 2.5);

    // Calculate marks
    const populatedQs = await Question.find({ _id: { $in: questions } });
    const totalMarks = populatedQs.reduce((sum, q) => sum + (q.marks || 1), 0);

    const customTest = await Test.create({
      title: `${originalTest.title} (Custom ${questions.length} Qs)`,
      description: `Customized version of ${originalTest.title} with ${questions.length} questions adjusted to your preference.`,
      type: originalTest.type,
      subjects: originalTest.subjects,
      questions,
      duration: calculatedDuration,
      totalMarks,
      negativeMarking: originalTest.negativeMarking,
      isPublished: true,
      shuffleQuestions: true,
      createdBy: req.user.id,
    });

    res.status(201).json({ success: true, data: customTest });
  } catch (error) {
    next(error);
  }
});

// @desc    Create test (admin/faculty)
router.post('/', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    req.body.createdBy = req.user.id;

    // If auto-generate questions
    if (req.body.autoGenerate) {
      const { subjects, topics, difficulty, questionCount } = req.body;
      const filter = { isActive: true };
      if (subjects && subjects.length) filter.subject = { $in: toObjectIds(subjects) };
      if (topics && topics.length) filter.topic = { $in: toObjectIds(topics) };
      if (difficulty && difficulty !== 'mixed') filter.difficulty = difficulty;

      const questions = await Question.aggregate([
        { $match: filter },
        { $sample: { size: parseInt(questionCount) || 30 } },
      ]);

      req.body.questions = questions.map(q => q._id);
      req.body.totalMarks = questions.reduce((sum, q) => sum + q.marks, 0);
    }

    const test = await Test.create(req.body);

    // Broadcast test notification to students if published
    if (test.isPublished) {
      try {
        const User = require('../models/User');
        const Notification = require('../models/Notification');
        const students = await User.find({ role: 'student' }).select('_id');
        const teacherName = req.user.name || 'Faculty';

        const notifs = students.map(s => ({
          user: s._id,
          title: `📝 New Test Published: ${test.title}`,
          message: `${teacherName} published a new ${test.questions?.length || ''} questions test. Start practicing!`,
          type: 'test',
          link: '/tests',
          isRead: false,
        }));

        if (notifs.length > 0) {
          await Notification.insertMany(notifs);
        }
      } catch (notifErr) {
        console.error('Test notification dispatch error:', notifErr);
      }
    }

    res.status(201).json({ success: true, data: test });
  } catch (error) {
    next(error);
  }
});

// @desc    Update test
router.put('/:id', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    const test = await Test.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!test) {
      return res.status(404).json({ success: false, message: 'Test not found' });
    }
    res.json({ success: true, data: test });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete test
router.delete('/:id', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    await Test.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Test deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
