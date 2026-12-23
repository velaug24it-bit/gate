const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Result = require('../models/Result');
const User = require('../models/User');

// @desc    Get leaderboard
router.get('/', auth, async (req, res, next) => {
  try {
    const { period = 'overall', subject } = req.query;

    let dateFilter = {};
    if (period === 'weekly') {
      dateFilter = { createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } };
    } else if (period === 'monthly') {
      dateFilter = { createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } };
    }

    const pipeline = [
      { $match: { ...dateFilter } },
      {
        $group: {
          _id: '$student',
          avgScore: { $avg: '$percentage' },
          avgAccuracy: { $avg: '$accuracy' },
          testsAttempted: { $sum: 1 },
          totalScore: { $sum: '$score' },
        },
      },
      { $sort: { avgScore: -1 } },
      { $limit: 50 },
    ];

    const leaderboard = await Result.aggregate(pipeline);

    // Populate student info
    const populated = await Promise.all(
      leaderboard.map(async (entry, index) => {
        const user = await User.findById(entry._id).select('name college avatar xp');
        return {
          rank: index + 1,
          student: user ? { id: user._id, name: user.name, college: user.college, avatar: user.avatar, xp: user.xp } : null,
          avgScore: Math.round(entry.avgScore),
          avgAccuracy: Math.round(entry.avgAccuracy),
          testsAttempted: entry.testsAttempted,
          totalScore: entry.totalScore,
        };
      })
    );

    res.json({ success: true, data: populated.filter(e => e.student) });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
