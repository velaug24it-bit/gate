require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../src/models/User');
const Subject = require('../src/models/Subject');
const Topic = require('../src/models/Topic');
const Question = require('../src/models/Question');
const Test = require('../src/models/Test');
const StudyMaterial = require('../src/models/StudyMaterial');
const Badge = require('../src/models/Badge');
const Notification = require('../src/models/Notification');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Subject.deleteMany({}),
      Topic.deleteMany({}),
      Question.deleteMany({}),
      Test.deleteMany({}),
      StudyMaterial.deleteMany({}),
      Badge.deleteMany({}),
      Notification.deleteMany({}),
    ]);
    console.log('Cleared existing data');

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
    console.log('Created subjects');

    // ====== TOPICS ======
    const topicsMap = {
      'Database Management Systems': [
        { name: 'ER Model', description: 'Entity-Relationship modeling for database design', difficulty: 'beginner' },
        { name: 'Relational Model', description: 'Relational algebra and relational calculus', difficulty: 'intermediate' },
        { name: 'SQL', description: 'Structured Query Language — DDL, DML, DCL', difficulty: 'beginner' },
        { name: 'Joins', description: 'Inner, Outer, Cross, Natural joins in SQL', difficulty: 'intermediate' },
        { name: 'Normalization', description: 'Normal forms: 1NF, 2NF, 3NF, BCNF', difficulty: 'advanced' },
        { name: 'Transactions', description: 'ACID properties, Serializability, Recovery', difficulty: 'advanced' },
        { name: 'Indexing', description: 'B-Trees, B+ Trees, Hashing, Dense and Sparse indexing', difficulty: 'intermediate' },
        { name: 'Concurrency Control', description: 'Locks, Timestamps, Deadlock handling', difficulty: 'advanced' },
        { name: 'Query Processing', description: 'Query optimization, Cost estimation, Join algorithms', difficulty: 'advanced' },
      ],
      'Operating Systems': [
        { name: 'Process Management', description: 'Process concepts, states, PCB, context switching', difficulty: 'beginner' },
        { name: 'Process Scheduling', description: 'FCFS, SJF, Priority, Round Robin, MLFQ', difficulty: 'intermediate' },
        { name: 'Process Synchronization', description: 'Critical section, Semaphores, Monitors', difficulty: 'advanced' },
        { name: 'Deadlocks', description: 'Deadlock prevention, avoidance, detection, recovery', difficulty: 'intermediate' },
        { name: 'Memory Management', description: 'Paging, Segmentation, Virtual memory', difficulty: 'advanced' },
        { name: 'Page Replacement', description: 'FIFO, LRU, Optimal, LFU algorithms', difficulty: 'intermediate' },
        { name: 'File Systems', description: 'File allocation, Directory structures, Free space management', difficulty: 'intermediate' },
        { name: 'Disk Scheduling', description: 'FCFS, SSTF, SCAN, C-SCAN, LOOK algorithms', difficulty: 'beginner' },
      ],
      'Computer Networks': [
        { name: 'Network Models', description: 'OSI model, TCP/IP model, comparison', difficulty: 'beginner' },
        { name: 'Data Link Layer', description: 'Framing, Error detection, Flow control, MAC protocols', difficulty: 'intermediate' },
        { name: 'Network Layer', description: 'IP addressing, Subnetting, Routing algorithms', difficulty: 'intermediate' },
        { name: 'Transport Layer', description: 'TCP, UDP, Flow control, Congestion control', difficulty: 'advanced' },
        { name: 'Application Layer', description: 'DNS, HTTP, FTP, SMTP, DHCP protocols', difficulty: 'beginner' },
        { name: 'Network Security', description: 'Firewalls, VPN, Encryption, Digital signatures', difficulty: 'intermediate' },
      ],
      'Algorithms': [
        { name: 'Complexity Analysis', description: 'Big-O, Omega, Theta notations, Recurrence relations', difficulty: 'beginner' },
        { name: 'Sorting Algorithms', description: 'Merge sort, Quick sort, Heap sort, Counting sort', difficulty: 'intermediate' },
        { name: 'Searching', description: 'Binary search, Hashing, Search trees', difficulty: 'beginner' },
        { name: 'Graph Algorithms', description: 'BFS, DFS, MST, Shortest paths', difficulty: 'intermediate' },
        { name: 'Dynamic Programming', description: 'Optimal substructure, Overlapping subproblems, DP table', difficulty: 'advanced' },
        { name: 'Greedy Algorithms', description: 'Activity selection, Huffman coding, Fractional knapsack', difficulty: 'intermediate' },
        { name: 'Divide and Conquer', description: 'Master theorem, Merge sort, Strassen multiplication', difficulty: 'intermediate' },
      ],
      'Programming & Data Structures': [
        { name: 'C Programming Basics', description: 'Variables, operators, control flow, functions, pointers', difficulty: 'beginner' },
        { name: 'Arrays and Strings', description: 'Array operations, 2D arrays, String manipulation', difficulty: 'beginner' },
        { name: 'Linked Lists', description: 'Singly, Doubly, Circular linked lists', difficulty: 'intermediate' },
        { name: 'Stacks and Queues', description: 'Stack/Queue operations, applications, implementations', difficulty: 'intermediate' },
        { name: 'Trees', description: 'Binary trees, BST, AVL trees, traversals', difficulty: 'intermediate' },
        { name: 'Hashing', description: 'Hash functions, Collision resolution, Open addressing', difficulty: 'intermediate' },
        { name: 'Heaps', description: 'Min-heap, Max-heap, Heap sort, Priority queue', difficulty: 'intermediate' },
      ],
    };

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
    console.log(`Created ${createdTopics.length} topics`);

    // ====== QUESTIONS ======
    const dbmsSubject = subjects.find(s => s.name === 'Database Management Systems');
    const osSubject = subjects.find(s => s.name === 'Operating Systems');
    const cnSubject = subjects.find(s => s.name === 'Computer Networks');
    const algoSubject = subjects.find(s => s.name === 'Algorithms');
    const dsSubject = subjects.find(s => s.name === 'Programming & Data Structures');

    const getTopicId = (subjectName, topicName) => {
      const subject = subjects.find(s => s.name === subjectName);
      return createdTopics.find(t => t.name === topicName && t.subject.toString() === subject._id.toString())?._id;
    };

    const questionsData = [
      // DBMS Questions
      {
        subject: dbmsSubject._id, topic: getTopicId('Database Management Systems', 'ER Model'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'Which of the following is NOT a type of attribute in an ER model?',
        options: [{ id: 'A', text: 'Simple' }, { id: 'B', text: 'Composite' }, { id: 'C', text: 'Sequential' }, { id: 'D', text: 'Derived' }],
        correctAnswer: 'C', explanation: 'Sequential is not a type of attribute in ER model. The valid types are Simple, Composite, Derived, Multi-valued, and Key attributes.',
        marks: 1, negativeMarks: 0.33, tags: ['ER Model', 'Attributes'],
      },
      {
        subject: dbmsSubject._id, topic: getTopicId('Database Management Systems', 'ER Model'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'In an ER diagram, a weak entity set is represented by:',
        options: [{ id: 'A', text: 'Single rectangle' }, { id: 'B', text: 'Double rectangle' }, { id: 'C', text: 'Diamond' }, { id: 'D', text: 'Double diamond' }],
        correctAnswer: 'B', explanation: 'A weak entity set is represented by a double rectangle in an ER diagram. A weak entity depends on a strong entity for its existence.',
        marks: 1, negativeMarks: 0.33, tags: ['ER Model', 'Weak Entity'],
      },
      {
        subject: dbmsSubject._id, topic: getTopicId('Database Management Systems', 'SQL'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'Which SQL command is used to remove all rows from a table without logging individual row deletions?',
        options: [{ id: 'A', text: 'DELETE' }, { id: 'B', text: 'TRUNCATE' }, { id: 'C', text: 'DROP' }, { id: 'D', text: 'REMOVE' }],
        correctAnswer: 'B', explanation: 'TRUNCATE removes all rows from a table without logging individual row deletions. DELETE logs each row deletion. DROP removes the entire table structure.',
        marks: 1, negativeMarks: 0.33, tags: ['SQL', 'DDL'],
      },
      {
        subject: dbmsSubject._id, topic: getTopicId('Database Management Systems', 'Normalization'),
        level: 3, difficulty: 'hard', type: 'MCQ',
        questionText: 'A relation R(A, B, C, D) with FDs {A→B, B→C, C→D, D→B}. The highest normal form of R is:',
        options: [{ id: 'A', text: '1NF' }, { id: 'B', text: '2NF' }, { id: 'C', text: '3NF' }, { id: 'D', text: 'BCNF' }],
        correctAnswer: 'C', explanation: 'With candidate key A, checking for 3NF: all FDs either have a superkey on LHS or RHS attributes are part of a candidate key. B→C: B is not a superkey, but C is not part of any candidate key. However, since there is a cycle B→C→D→B, and A is the only candidate key, this is in 3NF but not BCNF.',
        marks: 2, negativeMarks: 0.66, tags: ['Normalization', 'Normal Forms'],
      },
      {
        subject: dbmsSubject._id, topic: getTopicId('Database Management Systems', 'Joins'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'Which type of JOIN returns all rows from both tables, with NULL values where there is no match?',
        options: [{ id: 'A', text: 'INNER JOIN' }, { id: 'B', text: 'LEFT JOIN' }, { id: 'C', text: 'RIGHT JOIN' }, { id: 'D', text: 'FULL OUTER JOIN' }],
        correctAnswer: 'D', explanation: 'FULL OUTER JOIN returns all rows from both tables. Where there is no match, NULL values are filled in for columns from the table that lacks a matching row.',
        marks: 1, negativeMarks: 0.33, tags: ['SQL', 'Joins'],
      },
      {
        subject: dbmsSubject._id, topic: getTopicId('Database Management Systems', 'Transactions'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'Which property of ACID ensures that a transaction takes the database from one consistent state to another?',
        options: [{ id: 'A', text: 'Atomicity' }, { id: 'B', text: 'Consistency' }, { id: 'C', text: 'Isolation' }, { id: 'D', text: 'Durability' }],
        correctAnswer: 'B', explanation: 'Consistency ensures that a transaction brings the database from one valid state to another, maintaining all defined rules and constraints.',
        marks: 1, negativeMarks: 0.33, tags: ['Transactions', 'ACID'],
      },
      // OS Questions
      {
        subject: osSubject._id, topic: getTopicId('Operating Systems', 'Process Scheduling'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'In Round Robin scheduling with time quantum q, if there are n processes, the maximum waiting time for any process is:',
        options: [{ id: 'A', text: '(n-1) × q' }, { id: 'B', text: 'n × q' }, { id: 'C', text: '(n+1) × q' }, { id: 'D', text: 'Cannot be determined' }],
        correctAnswer: 'A', explanation: 'In Round Robin scheduling, a process waits at most (n-1) × q time before getting the CPU again, where n is the number of processes and q is the time quantum.',
        marks: 1, negativeMarks: 0.33, tags: ['Scheduling', 'Round Robin'],
      },
      {
        subject: osSubject._id, topic: getTopicId('Operating Systems', 'Process Synchronization'),
        level: 3, difficulty: 'hard', type: 'MCQ',
        questionText: 'Which of the following is NOT a necessary condition for deadlock?',
        options: [{ id: 'A', text: 'Mutual Exclusion' }, { id: 'B', text: 'Hold and Wait' }, { id: 'C', text: 'Preemption' }, { id: 'D', text: 'Circular Wait' }],
        correctAnswer: 'C', explanation: 'The four necessary conditions for deadlock are: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. "Preemption" is not a condition — in fact, "No Preemption" is the condition.',
        marks: 2, negativeMarks: 0.66, tags: ['Deadlock', 'Synchronization'],
      },
      {
        subject: osSubject._id, topic: getTopicId('Operating Systems', 'Memory Management'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'If a system has a page size of 4 KB and a 32-bit virtual address space, how many entries are in the page table?',
        options: [{ id: 'A', text: '2^10' }, { id: 'B', text: '2^20' }, { id: 'C', text: '2^22' }, { id: 'D', text: '2^32' }],
        correctAnswer: 'B', explanation: 'Page size = 4KB = 2^12 bytes. Virtual address space = 2^32. Number of pages = 2^32 / 2^12 = 2^20. So the page table has 2^20 entries.',
        marks: 2, negativeMarks: 0.66, tags: ['Paging', 'Virtual Memory'],
      },
      {
        subject: osSubject._id, topic: getTopicId('Operating Systems', 'Page Replacement'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'Which page replacement algorithm suffers from Belady\'s anomaly?',
        options: [{ id: 'A', text: 'LRU' }, { id: 'B', text: 'Optimal' }, { id: 'C', text: 'FIFO' }, { id: 'D', text: 'LFU' }],
        correctAnswer: 'C', explanation: 'FIFO page replacement algorithm can suffer from Belady\'s anomaly, where increasing the number of page frames can sometimes increase the number of page faults.',
        marks: 1, negativeMarks: 0.33, tags: ['Page Replacement', 'FIFO'],
      },
      {
        subject: osSubject._id, topic: getTopicId('Operating Systems', 'Process Management'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'The process state changes from running to waiting when:',
        options: [{ id: 'A', text: 'Time quantum expires' }, { id: 'B', text: 'Process issues an I/O request' }, { id: 'C', text: 'Process is terminated' }, { id: 'D', text: 'Interrupt occurs' }],
        correctAnswer: 'B', explanation: 'A process moves from running to waiting (blocked) state when it issues an I/O request or waits for an event. Time quantum expiry moves it to ready state.',
        marks: 1, negativeMarks: 0.33, tags: ['Process States'],
      },
      // CN Questions
      {
        subject: cnSubject._id, topic: getTopicId('Computer Networks', 'Network Layer'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'How many subnets and hosts per subnet are possible with a /26 subnet mask?',
        options: [{ id: 'A', text: '4 subnets, 62 hosts each' }, { id: 'B', text: '2 subnets, 126 hosts each' }, { id: 'C', text: '8 subnets, 30 hosts each' }, { id: 'D', text: '4 subnets, 64 hosts each' }],
        correctAnswer: 'A', explanation: 'A /26 mask means 26 network bits. For a Class C: 26-24=2 subnet bits → 2^2=4 subnets. Host bits = 32-26=6 → 2^6-2=62 usable hosts per subnet.',
        marks: 2, negativeMarks: 0.66, tags: ['Subnetting', 'IP Addressing'],
      },
      {
        subject: cnSubject._id, topic: getTopicId('Computer Networks', 'Transport Layer'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'TCP uses a three-way handshake to establish a connection. The correct order of messages is:',
        options: [{ id: 'A', text: 'SYN, ACK, SYN-ACK' }, { id: 'B', text: 'SYN, SYN-ACK, ACK' }, { id: 'C', text: 'ACK, SYN, SYN-ACK' }, { id: 'D', text: 'SYN-ACK, SYN, ACK' }],
        correctAnswer: 'B', explanation: 'TCP three-way handshake: Client sends SYN → Server responds with SYN-ACK → Client sends ACK. After this, the connection is established.',
        marks: 1, negativeMarks: 0.33, tags: ['TCP', 'Connection'],
      },
      {
        subject: cnSubject._id, topic: getTopicId('Computer Networks', 'Data Link Layer'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'Which error detection method uses polynomial division?',
        options: [{ id: 'A', text: 'Parity Check' }, { id: 'B', text: 'Checksum' }, { id: 'C', text: 'CRC' }, { id: 'D', text: 'Hamming Code' }],
        correctAnswer: 'C', explanation: 'CRC (Cyclic Redundancy Check) uses polynomial division to detect errors. The data is treated as a polynomial and divided by a generator polynomial.',
        marks: 1, negativeMarks: 0.33, tags: ['Error Detection', 'CRC'],
      },
      // Algorithm Questions
      {
        subject: algoSubject._id, topic: getTopicId('Algorithms', 'Complexity Analysis'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'What is the time complexity of binary search on a sorted array of n elements?',
        options: [{ id: 'A', text: 'O(n)' }, { id: 'B', text: 'O(log n)' }, { id: 'C', text: 'O(n log n)' }, { id: 'D', text: 'O(1)' }],
        correctAnswer: 'B', explanation: 'Binary search divides the search space in half with each comparison, resulting in O(log n) time complexity.',
        marks: 1, negativeMarks: 0.33, tags: ['Time Complexity', 'Binary Search'],
      },
      {
        subject: algoSubject._id, topic: getTopicId('Algorithms', 'Sorting Algorithms'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'Which sorting algorithm has the best worst-case time complexity?',
        options: [{ id: 'A', text: 'Quick Sort' }, { id: 'B', text: 'Merge Sort' }, { id: 'C', text: 'Bubble Sort' }, { id: 'D', text: 'Selection Sort' }],
        correctAnswer: 'B', explanation: 'Merge Sort has O(n log n) worst-case time complexity, which is the best among comparison-based sorting algorithms. Quick Sort has O(n²) worst case.',
        marks: 1, negativeMarks: 0.33, tags: ['Sorting', 'Time Complexity'],
      },
      {
        subject: algoSubject._id, topic: getTopicId('Algorithms', 'Dynamic Programming'),
        level: 3, difficulty: 'hard', type: 'MCQ',
        questionText: 'The time complexity of the matrix chain multiplication problem using dynamic programming for n matrices is:',
        options: [{ id: 'A', text: 'O(n²)' }, { id: 'B', text: 'O(n³)' }, { id: 'C', text: 'O(2^n)' }, { id: 'D', text: 'O(n!)' }],
        correctAnswer: 'B', explanation: 'Matrix chain multiplication using DP has O(n³) time complexity because we need three nested loops: one for chain length, one for starting matrix, and one for split point.',
        marks: 2, negativeMarks: 0.66, tags: ['DP', 'Matrix Chain'],
      },
      {
        subject: algoSubject._id, topic: getTopicId('Algorithms', 'Graph Algorithms'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'Dijkstra\'s algorithm does NOT work correctly with:',
        options: [{ id: 'A', text: 'Directed graphs' }, { id: 'B', text: 'Weighted graphs' }, { id: 'C', text: 'Graphs with negative edge weights' }, { id: 'D', text: 'Dense graphs' }],
        correctAnswer: 'C', explanation: 'Dijkstra\'s algorithm does not work correctly with negative edge weights because it makes greedy choices assuming shortest paths are finalized. Bellman-Ford handles negative weights.',
        marks: 1, negativeMarks: 0.33, tags: ['Graph', 'Dijkstra'],
      },
      // DS Questions
      {
        subject: dsSubject._id, topic: getTopicId('Programming & Data Structures', 'Trees'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'The minimum number of nodes in an AVL tree of height h is:',
        options: [{ id: 'A', text: '2^h' }, { id: 'B', text: '2^h - 1' }, { id: 'C', text: 'N(h) = N(h-1) + N(h-2) + 1' }, { id: 'D', text: 'h + 1' }],
        correctAnswer: 'C', explanation: 'The minimum number of nodes in an AVL tree follows the recurrence N(h) = N(h-1) + N(h-2) + 1, similar to Fibonacci numbers. N(0) = 1, N(1) = 2.',
        marks: 2, negativeMarks: 0.66, tags: ['AVL Tree', 'Balanced Trees'],
      },
      {
        subject: dsSubject._id, topic: getTopicId('Programming & Data Structures', 'Stacks and Queues'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'What is the output of this postfix expression: 5 3 + 8 2 - * ?',
        options: [{ id: 'A', text: '48' }, { id: 'B', text: '40' }, { id: 'C', text: '16' }, { id: 'D', text: '46' }],
        correctAnswer: 'A', explanation: '5 3 + = 8; 8 2 - = 6; 8 * 6 = 48. First add 5+3=8, then subtract 8-2=6, then multiply 8×6=48.',
        marks: 1, negativeMarks: 0.33, tags: ['Postfix', 'Stack'],
      },
      {
        subject: dsSubject._id, topic: getTopicId('Programming & Data Structures', 'Linked Lists'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'In a singly linked list, what is the time complexity of inserting a node at the beginning?',
        options: [{ id: 'A', text: 'O(n)' }, { id: 'B', text: 'O(log n)' }, { id: 'C', text: 'O(1)' }, { id: 'D', text: 'O(n²)' }],
        correctAnswer: 'C', explanation: 'Inserting at the beginning of a singly linked list is O(1) because we only need to update the head pointer and the new node\'s next pointer.',
        marks: 1, negativeMarks: 0.33, tags: ['Linked List', 'Insertion'],
      },
      {
        subject: dsSubject._id, topic: getTopicId('Programming & Data Structures', 'Hashing'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'In open addressing with linear probing, the primary disadvantage is:',
        options: [{ id: 'A', text: 'Secondary clustering' }, { id: 'B', text: 'Primary clustering' }, { id: 'C', text: 'High memory usage' }, { id: 'D', text: 'Complex implementation' }],
        correctAnswer: 'B', explanation: 'Linear probing suffers from primary clustering, where consecutive occupied slots form clusters, leading to longer probe sequences and degraded performance.',
        marks: 1, negativeMarks: 0.33, tags: ['Hashing', 'Collision Resolution'],
      },
      {
        subject: dsSubject._id, topic: getTopicId('Programming & Data Structures', 'C Programming Basics'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'What is the output of: printf("%d", sizeof(int) >= 4);',
        options: [{ id: 'A', text: '0' }, { id: 'B', text: '1' }, { id: 'C', text: '4' }, { id: 'D', text: 'Compilation error' }],
        correctAnswer: 'B', explanation: 'sizeof(int) is typically 4 bytes. The expression 4 >= 4 evaluates to 1 (true). So printf prints 1.',
        marks: 1, negativeMarks: 0.33, tags: ['C Programming', 'sizeof'],
      },
      // NAT Question
      {
        subject: algoSubject._id, topic: getTopicId('Algorithms', 'Complexity Analysis'),
        level: 2, difficulty: 'medium', type: 'NAT',
        questionText: 'What is the value of the recurrence T(n) = 2T(n/2) + n when T(1) = 1 and n = 8? (Answer as an integer)',
        options: [],
        correctAnswer: '24', explanation: 'T(8) = 2T(4) + 8. T(4) = 2T(2) + 4. T(2) = 2T(1) + 2 = 2(1) + 2 = 4. T(4) = 2(4) + 4 = 12. T(8) = 2(12) + 8 = 32. Using Master theorem: T(n) = n log n, so T(8) = 8 × 3 = 24.',
        marks: 2, negativeMarks: 0, tags: ['Recurrence', 'Master Theorem'],
      },
      // MSQ Question
      {
        subject: dbmsSubject._id, topic: getTopicId('Database Management Systems', 'SQL'),
        level: 2, difficulty: 'medium', type: 'MSQ',
        questionText: 'Which of the following are DDL (Data Definition Language) commands in SQL? (Select all that apply)',
        options: [{ id: 'A', text: 'CREATE' }, { id: 'B', text: 'INSERT' }, { id: 'C', text: 'ALTER' }, { id: 'D', text: 'DROP' }],
        correctAnswer: ['A', 'C', 'D'], explanation: 'DDL commands define/modify database structure: CREATE, ALTER, DROP, TRUNCATE. INSERT is a DML (Data Manipulation Language) command.',
        marks: 2, negativeMarks: 0, tags: ['SQL', 'DDL'],
      },
      // More questions
      {
        subject: cnSubject._id, topic: getTopicId('Computer Networks', 'Network Models'),
        level: 1, difficulty: 'easy', type: 'MCQ',
        questionText: 'How many layers does the OSI model have?',
        options: [{ id: 'A', text: '4' }, { id: 'B', text: '5' }, { id: 'C', text: '7' }, { id: 'D', text: '6' }],
        correctAnswer: 'C', explanation: 'The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.',
        marks: 1, negativeMarks: 0.33, tags: ['OSI Model'],
      },
      {
        subject: osSubject._id, topic: getTopicId('Operating Systems', 'Deadlocks'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'Banker\'s algorithm is used for:',
        options: [{ id: 'A', text: 'Deadlock prevention' }, { id: 'B', text: 'Deadlock avoidance' }, { id: 'C', text: 'Deadlock detection' }, { id: 'D', text: 'Deadlock recovery' }],
        correctAnswer: 'B', explanation: 'Banker\'s algorithm is a deadlock avoidance algorithm. It checks whether granting a resource request will leave the system in a safe state.',
        marks: 1, negativeMarks: 0.33, tags: ['Deadlock', 'Banker\'s Algorithm'],
      },
      {
        subject: algoSubject._id, topic: getTopicId('Algorithms', 'Greedy Algorithms'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'Which problem can be optimally solved using a greedy algorithm?',
        options: [{ id: 'A', text: '0/1 Knapsack' }, { id: 'B', text: 'Fractional Knapsack' }, { id: 'C', text: 'Longest Common Subsequence' }, { id: 'D', text: 'Matrix Chain Multiplication' }],
        correctAnswer: 'B', explanation: 'Fractional Knapsack can be optimally solved using greedy approach by selecting items with highest value/weight ratio. 0/1 Knapsack requires DP.',
        marks: 1, negativeMarks: 0.33, tags: ['Greedy', 'Knapsack'],
      },
      {
        subject: dbmsSubject._id, topic: getTopicId('Database Management Systems', 'Indexing'),
        level: 2, difficulty: 'medium', type: 'MCQ',
        questionText: 'In a B+ tree of order m, the maximum number of keys in an internal node is:',
        options: [{ id: 'A', text: 'm' }, { id: 'B', text: 'm-1' }, { id: 'C', text: 'm+1' }, { id: 'D', text: 'm/2' }],
        correctAnswer: 'B', explanation: 'In a B+ tree of order m, each internal node can have at most m children and m-1 keys. This is a fundamental property of B+ trees.',
        marks: 1, negativeMarks: 0.33, tags: ['B+ Tree', 'Indexing'],
      },
    ];

    const questions = await Question.create(
      questionsData.map(q => ({ ...q, createdBy: faculty._id }))
    );
    console.log(`Created ${questions.length} questions`);

    // ====== TESTS ======
    const dbmsQuestions = questions.filter(q => q.subject.toString() === dbmsSubject._id.toString());
    const osQuestions = questions.filter(q => q.subject.toString() === osSubject._id.toString());
    const cnQuestions = questions.filter(q => q.subject.toString() === cnSubject._id.toString());
    const algoQuestions = questions.filter(q => q.subject.toString() === algoSubject._id.toString());
    const dsQuestions = questions.filter(q => q.subject.toString() === dsSubject._id.toString());

    const tests = await Test.create([
      {
        title: 'DBMS Fundamentals Test',
        description: 'Test your knowledge of Database Management Systems basics including ER Model, SQL, and Normalization.',
        type: 'subject',
        subjects: [dbmsSubject._id],
        questions: dbmsQuestions.map(q => q._id),
        duration: 30,
        totalMarks: dbmsQuestions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        createdBy: faculty._id,
      },
      {
        title: 'Operating Systems Concepts',
        description: 'Practice test covering process management, scheduling, synchronization, and memory management.',
        type: 'subject',
        subjects: [osSubject._id],
        questions: osQuestions.map(q => q._id),
        duration: 30,
        totalMarks: osQuestions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        createdBy: faculty._id,
      },
      {
        title: 'Computer Networks Quiz',
        description: 'Quick quiz on networking fundamentals, protocols, and layers.',
        type: 'subject',
        subjects: [cnSubject._id],
        questions: cnQuestions.map(q => q._id),
        duration: 20,
        totalMarks: cnQuestions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        createdBy: faculty._id,
      },
      {
        title: 'Algorithms Challenge',
        description: 'Test your algorithmic thinking with questions on complexity, sorting, DP, and graph algorithms.',
        type: 'subject',
        subjects: [algoSubject._id],
        questions: algoQuestions.map(q => q._id),
        duration: 45,
        totalMarks: algoQuestions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        createdBy: faculty._id,
      },
      {
        title: 'Data Structures Practice',
        description: 'Practice test on fundamental data structures including trees, linked lists, and hashing.',
        type: 'practice',
        subjects: [dsSubject._id],
        questions: dsQuestions.map(q => q._id),
        duration: 30,
        totalMarks: dsQuestions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: false,
        isPublished: true,
        maxAttempts: 0,
        createdBy: faculty._id,
      },
      {
        title: 'GATE CSE Mock Test 1',
        description: 'Full-length mock test covering DBMS, OS, CN, Algorithms, and Data Structures.',
        type: 'mock',
        subjects: [dbmsSubject._id, osSubject._id, cnSubject._id, algoSubject._id, dsSubject._id],
        questions: questions.map(q => q._id),
        duration: 180,
        totalMarks: questions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        createdBy: faculty._id,
      },
      {
        title: 'GATE Simulation — Full Test',
        description: 'Complete GATE-style simulation with mixed difficulty and negative marking. Timed exam experience.',
        type: 'gate_simulation',
        subjects: [dbmsSubject._id, osSubject._id, cnSubject._id, algoSubject._id, dsSubject._id],
        questions: questions.map(q => q._id),
        duration: 180,
        totalMarks: questions.reduce((sum, q) => sum + q.marks, 0),
        negativeMarking: true,
        isPublished: true,
        shuffleQuestions: true,
        createdBy: faculty._id,
      },
    ]);
    console.log(`Created ${tests.length} tests`);

    const Attempt = require('../src/models/Attempt');
    const Result = require('../src/models/Result');

    await Promise.all([
      Attempt.deleteMany({}),
      Result.deleteMany({}),
    ]);

    // ====== STUDY MATERIALS WITH PDF ATTACHMENTS ======
    const erModelTopic = createdTopics.find(t => t.name === 'ER Model');
    const sqlTopic = createdTopics.find(t => t.name === 'SQL');
    const processTopic = createdTopics.find(t => t.name === 'Process Management');

    await StudyMaterial.create([
      {
        subject: dbmsSubject._id, topic: erModelTopic._id,
        title: 'Introduction to ER Model',
        description: 'Learn the fundamentals of Entity-Relationship modeling',
        content: `# Entity-Relationship (ER) Model\n\nThe ER model is a high-level data model that describes the structure of a database in terms of **entities**, **attributes**, and **relationships**.\n\n## Key Concepts\n\n### Entities\nAn entity is a real-world object that can be distinctly identified. Example: Student, Course, Department.\n\n### Attributes\nProperties that describe an entity:\n- **Simple**: Cannot be divided further (e.g., Age)\n- **Composite**: Can be divided (e.g., Name → First Name, Last Name)\n- **Derived**: Computed from other attributes (e.g., Age from DOB)\n- **Multi-valued**: Can have multiple values (e.g., Phone numbers)\n- **Key**: Uniquely identifies an entity (e.g., Roll Number)\n\n### Relationships\n- **One-to-One (1:1)**: One entity relates to exactly one other\n- **One-to-Many (1:N)**: One entity relates to many others\n- **Many-to-Many (M:N)**: Many entities relate to many others\n\n## Important Points for GATE\n\n1. Weak entities are denoted by double rectangles\n2. The degree of a relationship is the number of entity sets involved\n3. Total participation is shown by double lines\n4. Partial participation is shown by single lines`,
        type: 'notes', order: 1, uploadedBy: faculty._id,
      },
      {
        subject: dbmsSubject._id, topic: erModelTopic._id,
        title: 'ER Diagram Comprehensive Handout (PDF)',
        description: 'Official lecture handout on ER to Relational schema reduction with diagrams',
        content: `Complete reference notes on ER diagrams, cardinality constraints, and SQL mapping rules prepared by Prof. Sharma.`,
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        fileName: 'ER_Modeling_Lecture_Notes_GATE.pdf',
        fileType: 'pdf',
        fileSize: '2.4 MB',
        type: 'pdf',
        order: 2,
        uploadedBy: faculty._id,
      },
      {
        subject: dbmsSubject._id, topic: sqlTopic._id,
        title: 'SQL Complete Reference Handout (Word Doc)',
        description: 'Complete SQL reference with queries, joins, and indexing notes',
        content: `# SQL Reference Handout\n\nIncludes DDL, DML, subqueries, and window functions for GATE CSE.`,
        fileUrl: 'https://file-examples.com/storage/fe884762c966fbaec72e008/2017/02/file-sample_100kB.docx',
        fileName: 'GATE_SQL_Mastery_Guide.docx',
        fileType: 'docx',
        fileSize: '1.1 MB',
        type: 'document',
        order: 1,
        uploadedBy: faculty._id,
      },
      {
        subject: osSubject._id, topic: processTopic._id,
        title: 'Process Scheduling & Synchronization Handout (PDF)',
        description: 'Lecture slides and solved GATE PYQs on Process States & Semaphores',
        content: `Detailed operating system notes covering critical section problems, Peterson's algorithm, Semaphores, and CPU scheduling.`,
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        fileName: 'OS_Process_Scheduling_Handout.pdf',
        fileType: 'pdf',
        fileSize: '3.1 MB',
        type: 'pdf',
        order: 1,
        uploadedBy: faculty._id,
      }
    ]);
    console.log('Created study materials with PDF/Word attachments');

    // Update student completed topics
    student.completedTopics = [erModelTopic._id, sqlTopic._id, processTopic._id];
    await student.save();

    // Create sample attempt and result for the student in DBMS
    const dbmsTest = tests[0];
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
      percentage: 78,
      correct: 4,
      incorrect: 1,
      unattempted: 1,
      accuracy: 80,
      timeTaken: 1200,
      subjectAnalysis: [{
        subject: dbmsSubject._id,
        subjectName: dbmsSubject.name,
        correct: 4,
        incorrect: 1,
        unattempted: 1,
        total: 6,
        score: 7,
        maxScore: 10,
        accuracy: 80,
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
    console.log('Created sample student attempt & result for faculty tracking');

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
      { user: student._id, title: 'Welcome to GATEPrep!', message: 'Start your GATE preparation journey today. Explore subjects and take your first practice test.', type: 'info' },
      { user: student._id, title: 'New Mock Test Available', message: 'GATE CSE Mock Test 1 is now available. Test your preparation across all subjects!', type: 'test' },
      { user: student._id, title: 'Keep your streak going!', message: 'You have a 7-day streak. Don\'t break it — practice today!', type: 'reminder' },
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
