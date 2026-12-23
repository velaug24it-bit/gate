const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const Topic = require('../models/Topic');
const Question = require('../models/Question');
const StudyMaterial = require('../models/StudyMaterial');

// @desc    Get topics (optionally filter by subject)
// @route   GET /api/topics
router.get('/', async (req, res, next) => {
  try {
    const filter = { isActive: true };
    if (req.query.subject) {
      filter.subject = req.query.subject;
    }
    const topics = await Topic.find(filter).sort('order').populate('subject', 'name color icon');
    res.json({ success: true, data: topics });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single topic with study materials
// @route   GET /api/topics/:id
router.get('/:id', async (req, res, next) => {
  try {
    const topic = await Topic.findById(req.params.id)
      .populate({
        path: 'subject',
        select: 'name color icon faculty',
        populate: { path: 'faculty', select: 'name email avatar college department' }
      });
    if (!topic) {
      return res.status(404).json({ success: false, message: 'Topic not found' });
    }

    const materials = await StudyMaterial.find({
      isActive: true,
      $or: [
        { topic: topic._id },
        { subject: topic.subject._id, topic: null },
        { subject: topic.subject._id, topic: { $exists: false } },
      ],
    })
      .populate('uploadedBy', 'name email avatar')
      .sort('order');
    const questionsCount = await Question.countDocuments({ topic: topic._id, isActive: true });

    res.json({
      success: true,
      data: {
        ...topic.toObject(),
        materials,
        questionsCount,
      },
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Create topic
router.post('/', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    const topic = await Topic.create(req.body);
    res.status(201).json({ success: true, data: topic });
  } catch (error) {
    next(error);
  }
});

// @desc    Update topic
router.put('/:id', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    const topic = await Topic.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!topic) {
      return res.status(404).json({ success: false, message: 'Topic not found' });
    }
    res.json({ success: true, data: topic });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete topic
router.delete('/:id', auth, rbac('admin'), async (req, res, next) => {
  try {
    await Topic.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Topic deleted' });
  } catch (error) {
    next(error);
  }
});

// @desc    Mark topic complete for student
router.post('/:id/complete', auth, async (req, res, next) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user.id);
    if (!user.completedTopics.includes(req.params.id)) {
      user.completedTopics.push(req.params.id);
      user.xp += 25;
      await user.save();
    }
    res.json({ success: true, message: 'Topic marked as complete' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
