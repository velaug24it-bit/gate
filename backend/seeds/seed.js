require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Subject = require('../src/models/Subject');
const Topic = require('../src/models/Topic');
const Question = require('../src/models/Question');
const Test = require('../src/models/Test');
const StudyMaterial = require('../src/models/StudyMaterial');
const Badge = require('../src/models/Badge');
const Notification = require('../src/models/Notification');
const Attempt = require('../src/models/Attempt');
const Result = require('../src/models/Result');
const StudyPlan = require('../src/models/StudyPlan');

const topicsMap = require('./data/topicsData');
const buildQuestions = require('./data/questionsData');
const buildMaterials = require('./data/materialsData');
const buildExtraMaterials = require('./data/extraMaterialsData');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const seedEmails = [
      'admin@gateprep.com',
      'faculty@gateprep.com',
      'ananya.verma@gateprep.com',
      'rajesh.gupta@gateprep.com',
      'meenakshi@gateprep.com',
      'student@gateprep.com',
      'priya@gateprep.com',
      'amit@gateprep.com',
    ];

    // Clear existing curriculum & seed-only demo users (preserve real signed-up users)
    await Promise.all([
      User.deleteMany({ email: { $in: seedEmails } }),
      Subject.deleteMany({}),
      Topic.deleteMany({}),
      Question.deleteMany({}),
      Test.deleteMany({}),
      StudyMaterial.deleteMany({}),
      Badge.deleteMany({}),
      Notification.deleteMany({}),
      Attempt.deleteMany({}),
      Result.deleteMany({}),
      StudyPlan.deleteMany({}),
    ]);
    console.log('Cleared existing curriculum & demo data (preserved registered users)');

    // ====== USERS ======
    const users = await User.create([
      { name: 'Admin User', email: 'admin@gateprep.com', phone: '9000000001', password: 'admin123', role: 'admin', college: 'IIT Delhi', department: 'CSE', year: 4 },
      { name: 'Prof. Sharma (DBMS & OS)', email: 'faculty@gateprep.com', phone: '9000000002', password: 'faculty123', role: 'faculty', college: 'IIT Delhi', department: 'CSE', year: 4 },
      { name: 'Dr. Ananya Verma (Algorithms)', email: 'ananya.verma@gateprep.com', phone: '9000000006', password: 'faculty123', role: 'faculty', college: 'IISc Bangalore', department: 'CSE', year: 4 },
      { name: 'Prof. Rajesh Gupta (Networks)', email: 'rajesh.gupta@gateprep.com', phone: '9000000007', password: 'faculty123', role: 'faculty', college: 'IIT Bombay', department: 'CSE', year: 4 },
      { name: 'Dr. Meenakshi Sundaram (Math)', email: 'meenakshi@gateprep.com', phone: '9000000008', password: 'faculty123', role: 'faculty', college: 'IIT Madras', department: 'CSE', year: 4 },
      { name: 'Rahul Kumar', email: 'student@gateprep.com', phone: '9000000003', password: 'student123', role: 'student', college: 'NIT Trichy', department: 'CSE', year: 3, xp: 450, streak: 7 },
      { name: 'Priya Patel', email: 'priya@gateprep.com', phone: '9000000004', password: 'student123', role: 'student', college: 'BITS Pilani', department: 'CSE', year: 4, xp: 380, streak: 5 },
      { name: 'Amit Singh', email: 'amit@gateprep.com', phone: '9000000005', password: 'student123', role: 'student', college: 'IIT Bombay', department: 'CSE', year: 3, xp: 520, streak: 12 },
    ]);
    console.log('Created users');

    const faculty = users[1];
    const facultyAlgo = users[2];
    const facultyCN = users[3];
    const facultyMath = users[4];
    const student = users[5];

    // ====== SUBJECTS ======
    const subjectsData = [
      { name: 'Engineering Mathematics', description: 'Linear Algebra, Calculus, Probability, Statistics, and Numerical Methods for GATE CSE.', icon: 'Calculator', color: '#6366f1', order: 1, faculty: facultyMath._id },
      { name: 'Discrete Mathematics', description: 'Propositional logic, Sets, Relations, Functions, Graph Theory, and Combinatorics.', icon: 'Sigma', color: '#8b5cf6', order: 2, faculty: facultyMath._id },
      { name: 'Programming & Data Structures', description: 'C programming, Arrays, Linked Lists, Stacks, Queues, Trees, and Hashing.', icon: 'Code', color: '#06b6d4', order: 3, faculty: facultyAlgo._id },
      { name: 'Algorithms', description: 'Analysis, Sorting, Searching, Graph algorithms, Dynamic Programming, Greedy algorithms.', icon: 'GitBranch', color: '#10b981', order: 4, faculty: facultyAlgo._id },
      { name: 'Computer Organization', description: 'Machine instructions, ALU, CPU design, Memory hierarchy, I/O interface, Pipelining.', icon: 'Cpu', color: '#f59e0b', order: 5, faculty: faculty._id },
      { name: 'Operating Systems', description: 'Processes, Threads, Scheduling, Synchronization, Memory Management, File Systems.', icon: 'Monitor', color: '#ef4444', order: 6, faculty: faculty._id },
      { name: 'Database Management Systems', description: 'ER Model, Relational Model, SQL, Normalization, Transactions, Indexing, Concurrency.', icon: 'Database', color: '#3b82f6', order: 7, faculty: faculty._id },
      { name: 'Computer Networks', description: 'OSI/TCP-IP models, Data Link Layer, Network Layer, Transport Layer, Application Layer.', icon: 'Network', color: '#ec4899', order: 8, faculty: facultyCN._id },
      { name: 'Theory of Computation', description: 'Regular languages, Context-free languages, Turing machines, Undecidability, Complexity.', icon: 'Infinity', color: '#14b8a6', order: 9, faculty: faculty._id },
      { name: 'Compiler Design', description: 'Lexical analysis, Parsing, Syntax directed translation, Code optimization, Code generation.', icon: 'FileCode', color: '#f97316', order: 10, faculty: faculty._id },
      { name: 'Digital Logic', description: 'Boolean algebra, Logic gates, Combinational circuits, Sequential circuits, Minimization.', icon: 'CircuitBoard', color: '#84cc16', order: 11, faculty: faculty._id },
      { name: 'General Aptitude', description: 'Verbal reasoning, Numerical ability, Data interpretation for GATE.', icon: 'Brain', color: '#a855f7', order: 12, faculty: facultyMath._id },
    ];

    const subjects = await Subject.create(subjectsData);
    console.log(`Created ${subjects.length} subjects`);

    // ====== TOPICS (All 12 Subjects) ======
    const allTopics = [];
    for (const [subjectName, topics] of Object.entries(topicsMap)) {
      const subject = subjects.find(s => s.name === subjectName);
      if (!subject) continue;
      for (let i = 0; i < topics.length; i++) {
        allTopics.push({
          ...topics[i],
          subject: subject._id,
          order: i + 1,
        });
      }
    }

    const createdTopics = await Topic.create(allTopics);
    console.log(`Created ${createdTopics.length} topics across all 12 subjects`);

    // Helpers for mapping questions & materials
    const getSubjectId = (subjectName) =>
      subjects.find(s => s.name === subjectName)?._id;

    const getTopicId = (subjectName, topicName) => {
      const subId = getSubjectId(subjectName);
      return createdTopics.find(
        t => t.name === topicName && t.subject.toString() === subId?.toString()
      )?._id;
    };

    // ====== QUESTIONS (All 12 Subjects) ======
    const rawQuestions = buildQuestions(getSubjectId, getTopicId);
    const questions = await Question.create(
      rawQuestions.map(q => {
        const sub = subjects.find(s => s._id.toString() === q.subject.toString());
        return { ...q, createdBy: sub?.faculty || faculty._id };
      })
    );
    console.log(`Created ${questions.length} questions across all 12 subjects`);

    // ====== STUDY MATERIALS (Every topic of all 12 subjects + GeeksforGeeks References) ======
    const materialsPayload = [
      ...buildMaterials(subjects, createdTopics),
      ...buildExtraMaterials(subjects, createdTopics),
    ];
    const createdMaterials = await StudyMaterial.create(materialsPayload);
    console.log(`Created ${createdMaterials.length} study materials across all 12 subjects`);

    // ====== TESTS (Subject-wise Tests for all 12 subjects + Full Mock & Simulation) ======
    const testsPayload = subjects.map(sub => {
      const subQs = questions.filter(q => q.subject.toString() === sub._id.toString());
      return {
        title: `${sub.name} — Subject Test`,
        description: `Comprehensive GATE CSE assessment covering core concepts and PYQ-style problems in ${sub.name}.`,
        type: 'subject',
        subjects: [sub._id],
        questions: subQs.map(q => q._id),
        duration: Math.max(15, subQs.length * 4),
        totalMarks: subQs.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        createdBy: sub.faculty || faculty._id,
      };
    });

    // Add Full-Length Mock Tests & GATE Simulation
    testsPayload.push(
      {
        title: 'GATE CSE Full Syllabus Mock Test 1',
        description: 'Full-length mock test spanning all 12 GATE CSE subjects with negative marking.',
        type: 'mock',
        subjects: subjects.map(s => s._id),
        questions: questions.map(q => q._id),
        duration: 180,
        totalMarks: questions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        createdBy: faculty._id,
      },
      {
        title: 'GATE Simulation — All India CBT Pattern',
        description: 'Complete GATE-style CBT simulation with shuffled questions across all 12 subjects and standard negative marking.',
        type: 'gate_simulation',
        subjects: subjects.map(s => s._id),
        questions: questions.map(q => q._id),
        duration: 180,
        totalMarks: questions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        shuffleQuestions: true,
        createdBy: faculty._id,
      }
    );

    const tests = await Test.create(testsPayload);
    console.log(`Created ${tests.length} tests`);

    // ====== SAMPLE PROGRESS, ATTEMPT & RESULT ======
    const dbmsSubject = subjects.find(s => s.name === 'Database Management Systems');
    const erModelTopic = createdTopics.find(t => t.name === 'ER Model');
    const sqlTopic = createdTopics.find(t => t.name === 'SQL');
    const processTopic = createdTopics.find(t => t.name === 'Process Management');

    student.completedTopics = [erModelTopic._id, sqlTopic._id, processTopic._id].filter(Boolean);
    await student.save();

    const dbmsTest = tests.find(t => t.title.startsWith('Database Management Systems'));
    if (dbmsTest && dbmsTest.questions.length > 0) {
      const attempt = await Attempt.create({
        student: student._id,
        test: dbmsTest._id,
        answers: dbmsTest.questions.map((qId, i) => ({
          question: qId,
          selectedAnswer: i % 2 === 0 ? 'B' : 'A',
          timeSpent: 60,
          isVisited: true,
        })),
        startedAt: new Date(Date.now() - 3600 * 1000),
        submittedAt: new Date(),
        timeTaken: 1200,
        status: 'submitted',
      });

      await Result.create({
        student: student._id,
        test: dbmsTest._id,
        attempt: attempt._id,
        score: 7,
        totalMarks: dbmsTest.totalMarks || 10,
        percentage: 70,
        correct: 5,
        incorrect: 2,
        unattempted: Math.max(0, dbmsTest.questions.length - 7),
        accuracy: 71,
        timeTaken: 1200,
        subjectAnalysis: [{
          subject: dbmsSubject._id,
          subjectName: dbmsSubject.name,
          correct: 5,
          incorrect: 2,
          unattempted: Math.max(0, dbmsTest.questions.length - 7),
          total: dbmsTest.questions.length,
          score: 7,
          maxScore: dbmsTest.totalMarks || 10,
          accuracy: 71,
        }],
        topicAnalysis: [{
          topic: erModelTopic._id,
          topicName: erModelTopic.name,
          correct: 2,
          incorrect: 0,
          unattempted: 0,
          total: 2,
          score: 2,
          maxScore: 2,
          accuracy: 100,
        }],
      });
      console.log('Created sample student attempt & result');
    }

    // ====== BADGES ======
    await Badge.create([
      { name: 'First Test', description: 'Complete your first test', icon: '🏆', criteria: { type: 'tests_completed', value: 1 }, xpReward: 50 },
      { name: '7 Day Streak', description: 'Maintain a 7-day study streak', icon: '🔥', criteria: { type: 'streak', value: 7 }, xpReward: 100 },
      { name: '90% Accuracy', description: 'Achieve 90% accuracy in any test', icon: '🎯', criteria: { type: 'accuracy', value: 90 }, xpReward: 75 },
      { name: '100 Topics', description: 'Complete 100 topics', icon: '📚', criteria: { type: 'topics_completed', value: 100 }, xpReward: 200 },
      { name: 'GATE Challenger', description: 'Complete a GATE simulation test', icon: '🚀', criteria: { type: 'gate_simulation', value: 1 }, xpReward: 150 },
      { name: 'Quick Learner', description: 'Complete 10 topics in one week', icon: '⚡', criteria: { type: 'weekly_topics', value: 10 }, xpReward: 100 },
      { name: 'Perfect Score', description: 'Score 100% in any test', icon: '💎', criteria: { type: 'perfect_score', value: 100 }, xpReward: 250 },
    ]);
    console.log('Created badges');

    // ====== SAMPLE NOTIFICATIONS ======
    await Notification.create([
      { user: student._id, title: 'Welcome to GATEPrep!', message: 'All 12 GATE CSE subjects now include complete study notes, formula sheets, and practice tests.', type: 'info', link: '/subjects' },
      { user: student._id, title: 'New Mock Test Available', message: 'GATE CSE Full Syllabus Mock Test 1 is now live across all 12 subjects!', type: 'test', link: '/tests' },
      { user: student._id, title: 'Keep your streak going!', message: 'You have a 7-day streak. Practice today to stay on track!', type: 'reminder', link: '/practice' },
    ]);
    console.log('Created notifications');

    console.log('\n✅ Seed completed successfully!');
    console.log('\n📋 Demo Accounts:');
    console.log('  Admin:   admin@gateprep.com / admin123');
    console.log('  Faculty: faculty@gateprep.com / faculty123');
    console.log('  Student: student@gateprep.com / student123');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
