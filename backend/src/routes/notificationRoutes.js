const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Notification = require('../models/Notification');

// @desc    Get notifications for current user with automated deadline & update check
router.get('/', auth, async (req, res, next) => {
  try {
    const userId = req.user.id;

    // If student, check for study plan task deadlines & new materials
    if (req.user.role === 'student') {
      try {
        const StudyPlan = require('../models/StudyPlan');
        const plan = await StudyPlan.findOne({ student: userId, isActive: true });

        if (plan && plan.plan && plan.plan.length > 0) {
          // Check for incomplete tasks in the current week
          const currentWeek = plan.plan[0];
          if (currentWeek && currentWeek.days) {
            const incompleteDays = currentWeek.days.filter(d => !d.isCompleted);
            if (incompleteDays.length > 0) {
              const task = incompleteDays[0];
              const taskTitle = `⏰ Pending Study Task: ${task.topicName || 'Scheduled Topic'}`;
              
              // Check if we already alerted about this in the last 24 hours
              const recentAlert = await Notification.findOne({
                user: userId,
                title: taskTitle,
                createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
              });

              if (!recentAlert) {
                await Notification.create({
                  user: userId,
                  title: taskTitle,
                  message: `You have ${task.hours || 2} hrs scheduled for ${task.subjectName} (${task.day}). Complete today's goal to maintain your streak!`,
                  type: 'reminder',
                  link: '/study-plan',
                  isRead: false,
                });
              }
            }
          }
        }
      } catch (planErr) {
        console.error('Plan deadline check error:', planErr);
      }
    }

    const notifications = await Notification.find({ user: userId })
      .sort('-createdAt')
      .limit(50);
    const unreadCount = await Notification.countDocuments({ user: userId, isRead: false });

    res.json({ success: true, data: notifications, unreadCount });
  } catch (error) {
    next(error);
  }
});

// @desc    Mark notification as read
router.put('/:id/read', auth, async (req, res, next) => {
  try {
    await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { isRead: true }
    );
    const unreadCount = await Notification.countDocuments({ user: req.user.id, isRead: false });
    res.json({ success: true, message: 'Notification marked as read', unreadCount });
  } catch (error) {
    next(error);
  }
});

// @desc    Mark all as read
router.put('/read-all', auth, async (req, res, next) => {
  try {
    await Notification.updateMany({ user: req.user.id, isRead: false }, { isRead: true });
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
