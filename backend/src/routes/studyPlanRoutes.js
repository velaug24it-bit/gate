const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const StudyPlan = require('../models/StudyPlan');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');

// @desc    Get study plan for current student
router.get('/me', auth, async (req, res, next) => {
  try {
    const plan = await StudyPlan.findOne({ student: req.user.id, isActive: true });
    res.json({ success: true, data: plan });
  } catch (error) {
    next(error);
  }
});

// @desc    Create/update study plan
router.post('/', auth, async (req, res, next) => {
  try {
    const { targetDate, hoursPerDay, currentLevel } = req.body;

    // Deactivate existing plan
    await StudyPlan.updateMany({ student: req.user.id }, { isActive: false });

    // Generate plan based on subjects and topics
    const subjects = await Subject.find({ isActive: true }).sort('order');
    const allTopics = await Topic.find({ isActive: true }).sort('order');

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const weeks = [];
    let topicIndex = 0;
    const totalDays = Math.ceil((new Date(targetDate) - new Date()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.max(1, Math.ceil(totalDays / 7));

    for (let w = 0; w < Math.min(totalWeeks, 16); w++) {
      const weekDays = [];
      for (const day of days) {
        if (topicIndex < allTopics.length) {
          const topic = allTopics[topicIndex];
          const subject = subjects.find(s => s._id.toString() === topic.subject.toString());
          weekDays.push({
            day,
            subject: topic.subject,
            subjectName: subject ? subject.name : 'Unknown',
            topic: topic._id,
            topicName: topic.name,
            hours: hoursPerDay,
            isCompleted: false,
          });
          topicIndex++;
        }
      }
      if (weekDays.length > 0) {
        weeks.push({ week: w + 1, days: weekDays });
      }
    }

    const plan = await StudyPlan.create({
      student: req.user.id,
      targetDate,
      hoursPerDay,
      currentLevel,
      plan: weeks,
    });

    res.status(201).json({ success: true, data: plan });
  } catch (error) {
    next(error);
  }
});

// @desc    Mark a day complete
router.put('/:id/complete-day', auth, async (req, res, next) => {
  try {
    const { weekIndex, dayIndex } = req.body;
    const plan = await StudyPlan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Plan not found' });
    }

    if (plan.plan[weekIndex] && plan.plan[weekIndex].days[dayIndex]) {
      plan.plan[weekIndex].days[dayIndex].isCompleted = true;

      // Recalculate progress
      const totalDays = plan.plan.reduce((sum, w) => sum + w.days.length, 0);
      const completedDays = plan.plan.reduce(
        (sum, w) => sum + w.days.filter(d => d.isCompleted).length, 0
      );
      plan.progress = Math.round((completedDays / totalDays) * 100);
      plan.markModified('plan');
      await plan.save();
    }

    res.json({ success: true, data: plan });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
