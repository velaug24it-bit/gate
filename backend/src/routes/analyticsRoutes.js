const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const Result = require('../models/Result');
const User = require('../models/User');
const Test = require('../models/Test');
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const Subject = require('../models/Subject');
const Topic = require('../models/Topic');

// @desc    Get student analytics
router.get('/student', auth, async (req, res, next) => {
  try {
    const results = await Result.find({ student: req.user.id })
      .populate('test', 'title type')
      .sort('createdAt');

    const user = await User.findById(req.user.id);
    const testsAttempted = results.length;
    const avgScore = testsAttempted > 0
      ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / testsAttempted)
      : 0;
    const avgAccuracy = testsAttempted > 0
      ? Math.round(results.reduce((sum, r) => sum + r.accuracy, 0) / testsAttempted)
      : 0;
    const bestScore = testsAttempted > 0
      ? Math.max(...results.map(r => r.percentage))
      : 0;

    // Subject performance
    const subjectPerf = {};
    results.forEach(r => {
      r.subjectAnalysis.forEach(sa => {
        if (!subjectPerf[sa.subjectName]) {
          subjectPerf[sa.subjectName] = { total: 0, correct: 0, incorrect: 0, count: 0 };
        }
        subjectPerf[sa.subjectName].total += sa.total;
        subjectPerf[sa.subjectName].correct += sa.correct;
        subjectPerf[sa.subjectName].incorrect += sa.incorrect;
        subjectPerf[sa.subjectName].count++;
      });
    });

    const subjectPerformance = Object.entries(subjectPerf).map(([name, data]) => ({
      subject: name,
      accuracy: (data.correct + data.incorrect) > 0
        ? Math.round((data.correct / (data.correct + data.incorrect)) * 100)
        : 0,
      totalQuestions: data.total,
      correct: data.correct,
    }));

    // Weak and strong topics
    const topicPerf = {};
    results.forEach(r => {
      r.topicAnalysis.forEach(ta => {
        if (!topicPerf[ta.topicName]) {
          topicPerf[ta.topicName] = { total: 0, correct: 0, incorrect: 0 };
        }
        topicPerf[ta.topicName].total += ta.total;
        topicPerf[ta.topicName].correct += ta.correct;
        topicPerf[ta.topicName].incorrect += ta.incorrect;
      });
    });

    const topicPerformance = Object.entries(topicPerf).map(([name, data]) => ({
      topic: name,
      accuracy: (data.correct + data.incorrect) > 0
        ? Math.round((data.correct / (data.correct + data.incorrect)) * 100)
        : 0,
      totalQuestions: data.total,
    }));

    const weakTopics = topicPerformance.filter(t => t.accuracy < 60).sort((a, b) => a.accuracy - b.accuracy);
    const strongTopics = topicPerformance.filter(t => t.accuracy >= 80).sort((a, b) => b.accuracy - a.accuracy);

    // Score progression
    const scoreProgression = results.map(r => ({
      test: r.test?.title || 'Test',
      score: r.percentage,
      accuracy: r.accuracy,
      date: r.createdAt,
    }));

    res.json({
      success: true,
      data: {
        overview: {
          testsAttempted,
          avgScore,
          avgAccuracy,
          bestScore,
          streak: user.streak,
          xp: user.xp,
        },
        subjectPerformance,
        weakTopics,
        strongTopics,
        scoreProgression,
        recentResults: results.slice(-10).reverse(),
      },
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get faculty analytics
router.get('/faculty', auth, rbac('faculty', 'admin'), async (req, res, next) => {
  try {
    const questionsCreated = await Question.countDocuments({ createdBy: req.user.id });
    const testsCreated = await Test.countDocuments({ createdBy: req.user.id });
    const totalAttempts = await Attempt.countDocuments({
      test: { $in: await Test.find({ createdBy: req.user.id }).distinct('_id') },
      status: 'submitted',
    });

    res.json({
      success: true,
      data: {
        questionsCreated,
        testsCreated,
        totalAttempts,
      },
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get admin analytics
router.get('/admin', auth, rbac('admin'), async (req, res, next) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalFaculty = await User.countDocuments({ role: 'faculty' });
    const totalQuestions = await Question.countDocuments();
    const totalTests = await Test.countDocuments();
    const totalAttempts = await Attempt.countDocuments({ status: 'submitted' });
    const totalSubjects = await Subject.countDocuments({ isActive: true });

    // Active students (last 7 days)
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const activeStudents = await User.countDocuments({
      role: 'student',
      lastActive: { $gte: weekAgo },
    });

    // Average score across all results
    const avgResult = await Result.aggregate([
      { $group: { _id: null, avgScore: { $avg: '$percentage' } } },
    ]);

    res.json({
      success: true,
      data: {
        totalStudents,
        totalFaculty,
        totalQuestions,
        totalTests,
        totalAttempts,
        totalSubjects,
        activeStudents,
        avgScore: avgResult[0]?.avgScore ? Math.round(avgResult[0].avgScore) : 0,
      },
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get detailed student progress and test activity for a specific subject
// @route   GET /api/analytics/faculty/subject/:subjectId/students
router.get('/faculty/subject/:subjectId/students', auth, rbac('faculty', 'admin'), async (req, res, next) => {
  try {
    const { subjectId } = req.params;
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found' });
    }

    const topics = await Topic.find({ subject: subjectId, isActive: true });
    const topicIds = topics.map(t => t._id.toString());
    const totalSubjectTopics = topics.length;

    // Find tests that include this subject
    const subjectTests = await Test.find({ subjects: subjectId }).select('_id title totalMarks');
    const subjectTestIds = subjectTests.map(t => t._id);

    // Get all students
    const students = await User.find({ role: 'student' }).select('name email phone college department year avatar xp streak completedTopics lastActive');

    // For each student, calculate progress in this subject and test results
    const studentData = await Promise.all(
      students.map(async (student) => {
        const studentCompleted = (student.completedTopics || []).map(t => t.toString());
        const completedInSubject = studentCompleted.filter(t => topicIds.includes(t)).length;
        const progressPercentage = totalSubjectTopics > 0 ? Math.round((completedInSubject / totalSubjectTopics) * 100) : 0;

        // Results for this subject's tests
        const results = await Result.find({
          student: student._id,
          test: { $in: subjectTestIds },
        }).populate('test', 'title totalMarks duration').sort('-createdAt');

        const testsAttempted = results.length;
        const avgScore = testsAttempted > 0 ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / testsAttempted) : 0;
        const avgAccuracy = testsAttempted > 0 ? Math.round(results.reduce((sum, r) => sum + r.accuracy, 0) / testsAttempted) : 0;
        const bestScore = testsAttempted > 0 ? Math.max(...results.map(r => r.percentage)) : 0;

        return {
          student: {
            id: student._id,
            name: student.name,
            email: student.email,
            college: student.college || 'N/A',
            department: student.department || 'CSE',
            year: student.year || 4,
            avatar: student.avatar,
            xp: student.xp,
            streak: student.streak,
            lastActive: student.lastActive,
          },
          progress: {
            completedTopics: completedInSubject,
            totalTopics: totalSubjectTopics,
            percentage: progressPercentage,
          },
          testPerformance: {
            testsAttempted,
            avgScore,
            avgAccuracy,
            bestScore,
            results: results.map(r => ({
              id: r._id,
              testTitle: r.test?.title,
              score: r.score,
              totalMarks: r.totalMarks,
              percentage: r.percentage,
              accuracy: r.accuracy,
              submittedAt: r.createdAt,
            })),
          },
        };
      })
    );

    res.json({
      success: true,
      subject: {
        id: subject._id,
        name: subject.name,
        color: subject.color,
        icon: subject.icon,
        totalTopics: totalSubjectTopics,
      },
      data: studentData,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
