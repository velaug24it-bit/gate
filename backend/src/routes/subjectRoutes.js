const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');
const Question = require('../models/Question');

// Optional auth middleware for progress tracking & user context
router.use((req, res, next) => {
  const authMiddleware = require('../middleware/auth');
  if (req.headers.authorization) {
    return authMiddleware(req, res, next);
  }
  next();
});

// @desc    Get all subjects
// @route   GET /api/subjects
router.get('/', async (req, res, next) => {
  try {
    const subjects = await Subject.find({ isActive: true })
      .populate('faculty', 'name email avatar college department')
      .sort('order');

    // Get topic counts, question counts, and material counts for each subject
    const StudyMaterial = require('../models/StudyMaterial');
    const subjectsWithCounts = await Promise.all(
      subjects.map(async (subject) => {
        const topicsCount = await Topic.countDocuments({ subject: subject._id, isActive: true });
        const questionsCount = await Question.countDocuments({ subject: subject._id, isActive: true });
        const materialsCount = await StudyMaterial.countDocuments({ subject: subject._id, isActive: true });

        // If student, get completed topics count
        let completedTopics = 0;
        if (req.user) {
          const User = require('../models/User');
          const user = await User.findById(req.user.id);
          if (user && user.completedTopics) {
            const subjectTopics = await Topic.find({ subject: subject._id });
            const subjectTopicIds = subjectTopics.map(t => t._id.toString());
            completedTopics = user.completedTopics.filter(
              ct => subjectTopicIds.includes(ct.toString())
            ).length;
          }
        }

        return {
          ...subject.toObject(),
          topicsCount,
          questionsCount,
          materialsCount,
          completedTopics,
          progress: topicsCount > 0 ? Math.round((completedTopics / topicsCount) * 100) : 0,
        };
      })
    );

    res.json({ success: true, data: subjectsWithCounts });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single subject with topics, faculty, and uploaded study materials
// @route   GET /api/subjects/:id
router.get('/:id', async (req, res, next) => {
  try {
    const subject = await Subject.findById(req.params.id)
      .populate('faculty', 'name email avatar college department');
    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found' });
    }

    const topics = await Topic.find({ subject: subject._id, isActive: true }).sort('order');
    const StudyMaterial = require('../models/StudyMaterial');
    const materials = await StudyMaterial.find({ subject: subject._id, isActive: true })
      .populate('uploadedBy', 'name email avatar')
      .populate('topic', 'name')
      .sort('order');

    // Get question counts per topic
    const topicsWithCounts = await Promise.all(
      topics.map(async (topic) => {
        const questionsCount = await Question.countDocuments({ topic: topic._id, isActive: true });
        let isCompleted = false;
        if (req.user) {
          isCompleted = req.user.completedTopics?.includes(topic._id) || false;
        }
        return {
          ...topic.toObject(),
          questionsCount,
          isCompleted,
        };
      })
    );

    res.json({
      success: true,
      data: {
        ...subject.toObject(),
        topics: topicsWithCounts,
        materials,
      },
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Assign faculty teacher to subject
// @route   PUT /api/subjects/:id/assign-faculty
router.put('/:id/assign-faculty', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    const facultyId = req.body.facultyId || req.user.id;
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      { faculty: facultyId },
      { new: true }
    ).populate('faculty', 'name email avatar college department');

    res.json({ success: true, data: subject });
  } catch (error) {
    next(error);
  }
});

// @desc    Create subject (admin/faculty only)
// @route   POST /api/subjects
router.post('/', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    const subject = await Subject.create(req.body);
    res.status(201).json({ success: true, data: subject });
  } catch (error) {
    next(error);
  }
});

// @desc    Update subject
// @route   PUT /api/subjects/:id
router.put('/:id', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found' });
    }
    res.json({ success: true, data: subject });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete subject
// @route   DELETE /api/subjects/:id
router.delete('/:id', auth, rbac('admin'), async (req, res, next) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found' });
    }
    res.json({ success: true, message: 'Subject deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
