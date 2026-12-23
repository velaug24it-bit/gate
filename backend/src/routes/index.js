const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/subjects', require('./subjectRoutes'));
router.use('/topics', require('./topicRoutes'));
router.use('/questions', require('./questionRoutes'));
router.use('/tests', require('./testRoutes'));
router.use('/attempts', require('./attemptRoutes'));
router.use('/results', require('./resultRoutes'));
router.use('/analytics', require('./analyticsRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/study-plans', require('./studyPlanRoutes'));
router.use('/notifications', require('./notificationRoutes'));
router.use('/ai', require('./aiRoutes'));
router.use('/leaderboard', require('./leaderboardRoutes'));
router.use('/study-materials', require('./studyMaterialRoutes'));
router.use('/upload', require('./uploadRoutes'));

module.exports = router;
