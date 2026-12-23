const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Test = require('../models/Test');
const Attempt = require('../models/Attempt');
const Question = require('../models/Question');
const Result = require('../models/Result');
const User = require('../models/User');

const isAnswerEmpty = (selectedAnswer) =>
  selectedAnswer === null ||
  selectedAnswer === undefined ||
  selectedAnswer === '' ||
  (Array.isArray(selectedAnswer) && selectedAnswer.length === 0);

// @desc    Start a test attempt
// @route   POST /api/attempts/start
router.post('/start', auth, async (req, res, next) => {
  try {
    const { testId } = req.body;
    const test = await Test.findById(testId).populate('questions');

    if (!test) {
      return res.status(404).json({ success: false, message: 'Test not found' });
    }

    // Check for existing in-progress attempt
    const existingAttempt = await Attempt.findOne({
      student: req.user.id,
      test: testId,
      status: 'in_progress',
    });

    if (existingAttempt) {
      // Return existing attempt (supports browser refresh recovery)
      return res.json({ success: true, data: existingAttempt, resumed: true });
    }

    // Check max attempts
    const attemptCount = await Attempt.countDocuments({
      student: req.user.id,
      test: testId,
      status: 'submitted',
    });

    if (test.maxAttempts > 0 && attemptCount >= test.maxAttempts) {
      return res.status(400).json({
        success: false,
        message: 'Maximum attempts reached for this test',
      });
    }

    // Create answers array
    let questions = test.questions;
    if (test.shuffleQuestions) {
      questions = [...questions].sort(() => Math.random() - 0.5);
    }

    const answers = questions.map(q => ({
      question: q._id,
      selectedAnswer: null,
      timeSpent: 0,
      isMarked: false,
      isVisited: false,
    }));

    const attempt = await Attempt.create({
      student: req.user.id,
      test: testId,
      answers,
      startedAt: new Date(),
    });

    res.status(201).json({ success: true, data: attempt });
  } catch (error) {
    next(error);
  }
});

// @desc    Save answer for a question
// @route   PUT /api/attempts/:id/answer
router.put('/:id/answer', auth, async (req, res, next) => {
  try {
    const { questionId, selectedAnswer, timeSpent, isMarked, isVisited } = req.body;

    const attempt = await Attempt.findOne({
      _id: req.params.id,
      student: req.user.id,
      status: 'in_progress',
    });

    if (!attempt) {
      return res.status(404).json({ success: false, message: 'Active attempt not found' });
    }

    const answerIndex = attempt.answers.findIndex(
      a => a.question.toString() === questionId
    );

    if (answerIndex === -1) {
      return res.status(400).json({ success: false, message: 'Question not in this test' });
    }

    if (selectedAnswer !== undefined) attempt.answers[answerIndex].selectedAnswer = selectedAnswer;
    if (timeSpent !== undefined) attempt.answers[answerIndex].timeSpent = timeSpent;
    if (isMarked !== undefined) attempt.answers[answerIndex].isMarked = isMarked;
    if (isVisited !== undefined) attempt.answers[answerIndex].isVisited = isVisited;
    attempt.autoSavedAt = new Date();

    await attempt.save();

    res.json({ success: true, message: 'Answer saved' });
  } catch (error) {
    next(error);
  }
});

// @desc    Submit attempt
// @route   POST /api/attempts/:id/submit
router.post('/:id/submit', auth, async (req, res, next) => {
  try {
    const attempt = await Attempt.findOne({
      _id: req.params.id,
      student: req.user.id,
    }).populate({
      path: 'test',
      populate: { path: 'questions' },
    });

    if (!attempt) {
      return res.status(404).json({ success: false, message: 'Attempt not found' });
    }

    if (attempt.status === 'submitted') {
      const result = await Result.findOne({ attempt: attempt._id });
      return res.json({ success: true, data: result, message: 'Already submitted' });
    }

    attempt.status = 'submitted';
    attempt.submittedAt = new Date();
    attempt.timeTaken = Math.floor((attempt.submittedAt - attempt.startedAt) / 1000);
    await attempt.save();

    // Calculate result
    const test = attempt.test;
    const questions = test.questions;
    let score = 0;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    const questionAnalysis = [];
    const subjectMap = {};
    const topicMap = {};

    for (const answer of attempt.answers) {
      const question = questions.find(q => q._id.toString() === answer.question.toString());
      if (!question) continue;

      let isCorrect = false;
      let marksObtained = 0;

      if (isAnswerEmpty(answer.selectedAnswer)) {
        unattempted++;
      } else {
        // Check answer
        if (question.type === 'MCQ') {
          isCorrect = answer.selectedAnswer === question.correctAnswer;
        } else if (question.type === 'MSQ') {
          const correctArr = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
          const answerArr = Array.isArray(answer.selectedAnswer) ? answer.selectedAnswer : [];
          isCorrect = correctArr.length === answerArr.length &&
            correctArr.every(a => answerArr.includes(a));
        } else if (question.type === 'NAT') {
          const correctVal = parseFloat(question.correctAnswer);
          const answerVal = parseFloat(answer.selectedAnswer);
          isCorrect = Math.abs(correctVal - answerVal) < 0.01;
        }

        if (isCorrect) {
          correct++;
          marksObtained = question.marks;
          score += question.marks;
        } else {
          incorrect++;
          if (test.negativeMarking) {
            marksObtained = -question.negativeMarks;
            score -= question.negativeMarks;
          }
        }
      }

      questionAnalysis.push({
        question: question._id,
        selectedAnswer: answer.selectedAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        marksObtained,
        timeSpent: answer.timeSpent,
      });

      // Subject analysis
      const subjectId = question.subject.toString();
      if (!subjectMap[subjectId]) {
        subjectMap[subjectId] = { subject: question.subject, correct: 0, incorrect: 0, unattempted: 0, total: 0, score: 0, maxScore: 0 };
      }
      subjectMap[subjectId].total++;
      subjectMap[subjectId].maxScore += question.marks;
      if (isAnswerEmpty(answer.selectedAnswer)) {
        subjectMap[subjectId].unattempted++;
      } else if (isCorrect) {
        subjectMap[subjectId].correct++;
        subjectMap[subjectId].score += question.marks;
      } else {
        subjectMap[subjectId].incorrect++;
      }

      // Topic analysis
      const topicId = question.topic.toString();
      if (!topicMap[topicId]) {
        topicMap[topicId] = { topic: question.topic, correct: 0, incorrect: 0, unattempted: 0, total: 0, score: 0, maxScore: 0 };
      }
      topicMap[topicId].total++;
      topicMap[topicId].maxScore += question.marks;
      if (isAnswerEmpty(answer.selectedAnswer)) {
        topicMap[topicId].unattempted++;
      } else if (isCorrect) {
        topicMap[topicId].correct++;
        topicMap[topicId].score += question.marks;
      } else {
        topicMap[topicId].incorrect++;
      }
    }

    const totalMarks = test.totalMarks || questions.reduce((sum, q) => sum + q.marks, 0);
    const percentage = totalMarks > 0 ? Math.round((Math.max(0, score) / totalMarks) * 100) : 0;
    const accuracy = (correct + incorrect) > 0 ? Math.round((correct / (correct + incorrect)) * 100) : 0;

    // Build subject/topic analysis arrays with names
    const Subject = require('../models/Subject');
    const Topic = require('../models/Topic');

    const subjectAnalysis = await Promise.all(
      Object.values(subjectMap).map(async (sa) => {
        const sub = await Subject.findById(sa.subject);
        return {
          ...sa,
          subjectName: sub ? sub.name : 'Unknown',
          accuracy: (sa.correct + sa.incorrect) > 0 ? Math.round((sa.correct / (sa.correct + sa.incorrect)) * 100) : 0,
        };
      })
    );

    const topicAnalysis = await Promise.all(
      Object.values(topicMap).map(async (ta) => {
        const top = await Topic.findById(ta.topic);
        return {
          ...ta,
          topicName: top ? top.name : 'Unknown',
          accuracy: (ta.correct + ta.incorrect) > 0 ? Math.round((ta.correct / (ta.correct + ta.incorrect)) * 100) : 0,
        };
      })
    );

    const result = await Result.create({
      student: req.user.id,
      test: test._id,
      attempt: attempt._id,
      score: Math.max(0, score),
      totalMarks,
      percentage,
      correct,
      incorrect,
      unattempted,
      accuracy,
      timeTaken: attempt.timeTaken,
      subjectAnalysis,
      topicAnalysis,
      questionAnalysis,
    });

    // Award XP
    let xpEarned = 10 + Math.floor(percentage / 10) * 5;
    await User.findByIdAndUpdate(req.user.id, { $inc: { xp: xpEarned } });

    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
});

// @desc    Get attempt
router.get('/:id', auth, async (req, res, next) => {
  try {
    const attempt = await Attempt.findById(req.params.id)
      .populate({
        path: 'test',
        populate: [
          { path: 'questions' },
          { path: 'subjects', select: 'name' },
        ],
      });

    if (!attempt) {
      return res.status(404).json({ success: false, message: 'Attempt not found' });
    }

    if (req.user.role === 'student' && attempt.student.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this attempt' });
    }

    res.json({ success: true, data: attempt });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
