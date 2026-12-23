const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const StudyMaterial = require('../models/StudyMaterial');

// @desc    Get study materials
router.get('/', async (req, res, next) => {
  try {
    const filter = { isActive: true };
    if (req.query.subject) filter.subject = req.query.subject;
    if (req.query.topic) filter.topic = req.query.topic;
    if (req.query.type) filter.type = req.query.type;

    const materials = await StudyMaterial.find(filter)
      .populate('subject', 'name color icon')
      .populate('topic', 'name')
      .populate('uploadedBy', 'name email avatar')
      .sort('order');
    res.json({ success: true, data: materials });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single study material by ID
router.get('/:id', async (req, res, next) => {
  try {
    const material = await StudyMaterial.findById(req.params.id)
      .populate('subject', 'name color icon')
      .populate('topic', 'name')
      .populate('uploadedBy', 'name email avatar');
    if (!material) {
      return res.status(404).json({ success: false, message: 'Study material not found' });
    }
    res.json({ success: true, data: material });
  } catch (error) {
    next(error);
  }
});

// @desc    Create study material with file support
router.post('/', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    req.body.uploadedBy = req.user.id;
    const material = await StudyMaterial.create(req.body);

    // If faculty uploaded material for a subject, set them as the faculty for this subject
    let subjectName = 'GATE CSE';
    if (req.body.subject) {
      const Subject = require('../models/Subject');
      const sub = await Subject.findByIdAndUpdate(req.body.subject, { faculty: req.user.id });
      if (sub) subjectName = sub.name;
    }

    // Broadcast notification to all students
    try {
      const User = require('../models/User');
      const Notification = require('../models/Notification');
      const students = await User.find({ role: 'student' }).select('_id');
      const teacherName = req.user.name || 'Your Faculty Mentor';

      const notifs = students.map(s => ({
        user: s._id,
        title: `📚 New Study Material: ${material.title}`,
        message: `${teacherName} uploaded a new handout for ${subjectName}.`,
        type: 'info',
        link: req.body.subject ? `/subjects/${req.body.subject}` : '/subjects',
        isRead: false,
      }));

      if (notifs.length > 0) {
        await Notification.insertMany(notifs);
      }
    } catch (notifErr) {
      console.error('Notification dispatch error:', notifErr);
    }

    res.status(201).json({ success: true, data: material });
  } catch (error) {
    next(error);
  }
});

// @desc    Update study material
router.put('/:id', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    const material = await StudyMaterial.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!material) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: material });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete study material
router.delete('/:id', auth, rbac('admin', 'faculty'), async (req, res, next) => {
  try {
    await StudyMaterial.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
