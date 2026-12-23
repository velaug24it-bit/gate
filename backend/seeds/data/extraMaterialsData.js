/**
 * Additional GeeksforGeeks GATE CSE reference documents, Last Minute Notes links,
 * and worked examples across all 12 subjects.
 */
const buildExtraMaterials = (subjects, createdTopics) => {
  const extras = [];

  const getSubject = (name) => subjects.find((s) => s.name === name);
  const getTopic = (subjectName, topicName) => {
    const sub = getSubject(subjectName);
    if (!sub) return null;
    return createdTopics.find(
      (t) => t.name === topicName && t.subject.toString() === sub._id.toString()
    );
  };

  const add = (subjectName, topicName, items) => {
    const sub = getSubject(subjectName);
    const top = topicName ? getTopic(subjectName, topicName) : null;
    if (!sub) return;
    items.forEach((item, idx) => {
      extras.push({
        subject: sub._id,
        topic: top ? top._id : undefined,
        uploadedBy: sub.faculty,
        order: item.order || 50 + idx,
        type: item.type || 'reference',
        fileType: item.fileType || 'reference',
        fileUrl: item.fileUrl || '',
        fileName: item.fileName || '',
        fileSize: item.fileSize || 'GeeksforGeeks Guide',
        title: item.title,
        description: item.description,
        content: item.content,
      });
    });
  };

  // ====== 1. ENGINEERING MATHEMATICS ======
  add('Engineering Mathematics', null, [
    {
      title: 'GeeksforGeeks: Last Minute Notes — Engineering Mathematics',
      description: 'Official GeeksforGeeks quick revision sheet covering Linear Algebra, Calculus, and Probability for GATE.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-engineering-mathematics/',
      fileName: 'GFG_Engineering_Mathematics_LMN.html',
      content: `# GeeksforGeeks: Last Minute Notes — Engineering Mathematics

Use this quick-revision guide alongside the topic notes for Linear Algebra, Calculus, Probability & Statistics, and Numerical Methods.

## High-Yield GATE Checklist
- **Linear Algebra**: Rank, consistency of $AX=B$, eigenvalues & eigenvectors, Cayley-Hamilton theorem.
- **Calculus**: Taylor expansions, L'Hôpital's rule, definite integrals, local/global extrema.
- **Probability**: Conditional probability, Bayes' theorem, Binomial, Poisson, Uniform, Normal & Exponential distributions.`,
    },
    {
      title: 'GeeksforGeeks: Engineering Mathematics GATE CSE PYQs',
      description: 'Curated archive of solved GATE CSE previous year questions on Engineering Mathematics.',
      fileUrl: 'https://www.geeksforgeeks.org/engineering-mathematics-gate-cse-previous-year-questions/',
      fileName: 'GFG_Engineering_Math_GATE_PYQs.html',
      content: `# Engineering Mathematics — GATE PYQ Practice Guide

Review solved previous year GATE CSE questions on Matrices, Determinants, Limits, Maxima/Minima, and Probability Distributions on GeeksforGeeks.`,
    },
  ]);

  add('Engineering Mathematics', 'Linear Algebra', [
    {
      title: 'Solved GATE Examples: Rank & Eigenvalues',
      type: 'example',
      fileType: 'example',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-engineering-mathematics/',
      fileName: 'GFG_Linear_Algebra_Reference',
      description: 'Step-by-step worked problems on matrix rank, nullity, and eigenvalue properties.',
      content: `# Solved Examples: Linear Algebra

## Example 1: Eigenvalues of Matrix Polynomials
If $A$ is a $3 \\times 3$ matrix with eigenvalues $1, -2, 3$, find $\\det(A^2 + 2A + I)$:
- Eigenvalues of $A^2 + 2A + I = (A + I)^2$ are $(\\lambda + 1)^2$:
  - $(1+1)^2 = 4$, $(-2+1)^2 = 1$, $(3+1)^2 = 16$
- Determinant = product of eigenvalues = $4 \\times 1 \\times 16 = 64$.

## Example 2: System Consistency
For $x + y + z = 3$, $2x + 2y + 2z = 6$, $3x + 3y + 3z = 9$:
- $\\text{rank}(A) = \\text{rank}([A|B]) = 1 < 3$, so the system has **infinitely many solutions** with $3 - 1 = 2$ free parameters.`,
    },
  ]);

  // ====== 2. DISCRETE MATHEMATICS ======
  add('Discrete Mathematics', null, [
    {
      title: 'GeeksforGeeks: Discrete Mathematics Complete Tutorial',
      description: 'Structured GeeksforGeeks tutorial covering Logic, Sets, Relations, Graph Theory, Combinatorics, and Groups.',
      fileUrl: 'https://www.geeksforgeeks.org/discrete-mathematics-tutorial/',
      fileName: 'GFG_Discrete_Math_Tutorial.html',
      content: `# GeeksforGeeks: Discrete Mathematics Tutorial

Complete reference index covering Propositional & First-Order Logic, Posets, Lattices, Group Theory, Combinatorics, and Graph Theory.`,
    },
    {
      title: 'GeeksforGeeks: Last Minute Notes — Discrete Mathematics',
      description: 'High-yield summary formulas and theorems for GATE Discrete Mathematics.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-discrete-mathematics/',
      fileName: 'GFG_Discrete_Math_LMN.html',
      content: `# Last Minute Notes — Discrete Mathematics

Quick revision of truth tables, quantifier equivalences, Hasse diagrams, Pigeonhole principle, Euler/Hamilton graphs, and Lagrange's theorem.`,
    },
    {
      title: 'GeeksforGeeks: Discrete Mathematics GATE CSE PYQs',
      description: 'Solved previous year GATE CSE questions on Logic, Relations, Combinatorics, and Graphs.',
      fileUrl: 'https://www.geeksforgeeks.org/discrete-mathematics-gate-cse-previous-year-questions/',
      fileName: 'GFG_Discrete_Math_PYQs.html',
      content: `# Discrete Mathematics GATE PYQ Archive

Practice authentic previous year GATE questions with detailed explanations on GeeksforGeeks.`,
    },
  ]);

  // ====== 3. PROGRAMMING & DATA STRUCTURES ======
  add('Programming & Data Structures', null, [
    {
      title: 'GeeksforGeeks: DSA Complete Guide for GATE CS',
      description: 'Official GeeksforGeeks GATE CS Data Structures & Algorithms syllabus notes and preparation guide.',
      fileUrl: 'https://www.geeksforgeeks.org/dsa-guide-for-gate-cs-exam-notes-syllabus-preparation-strategy/',
      fileName: 'GFG_DSA_GATE_Guide.html',
      content: `# GeeksforGeeks: DSA Guide for GATE CS

Covers C Programming pointers & recursion, Arrays, Linked Lists, Stacks, Queues, Trees, BST, AVL, Heaps, and Hashing.`,
    },
    {
      title: 'GeeksforGeeks: Last Minute Notes — Data Structures using C',
      description: 'Rapid revision notes on C data structures, complexities, and pointer tricks.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-data-structures-using-c/',
      fileName: 'GFG_DS_C_LMN.html',
      content: `# Last Minute Notes — Data Structures using C

Review time/space complexities of arrays, linked lists, stacks, queues, trees, and hash tables before exams.`,
    },
  ]);

  add('Programming & Data Structures', 'Stacks and Queues', [
    {
      title: 'GeeksforGeeks: Stack Notes for GATE Exam',
      fileUrl: 'https://www.geeksforgeeks.org/stack-notes-for-gate-exam/',
      fileName: 'GFG_Stack_Notes_GATE.html',
      description: 'Dedicated GATE notes on stack operations, Catalan counts for stack-sortable permutations, and expression parsing.',
      content: `# Stack Notes for GATE

Number of distinct permutations obtainable using a stack for $n$ ordered inputs is the **Catalan number**:
$$C_n = \\frac{1}{n+1}\\binom{2n}{n}$$`,
    },
  ]);

  add('Programming & Data Structures', 'Trees', [
    {
      title: 'GeeksforGeeks: Trees Notes for GATE Exam',
      fileUrl: 'https://www.geeksforgeeks.org/trees-notes-for-gate-exam/',
      fileName: 'GFG_Trees_Notes_GATE.html',
      description: 'Comprehensive GATE notes on Binary Trees, BST, AVL rotations, and tree traversals.',
      content: `# Trees Notes for GATE

Covers strict/full/complete binary tree bounds, BST insertion/deletion, and AVL height balancing.`,
    },
  ]);

  // ====== 4. ALGORITHMS ======
  add('Algorithms', null, [
    {
      title: 'GeeksforGeeks: GATE Short Notes — Algorithms & Complexity',
      description: 'Central GeeksforGeeks GATE CS short notes hub for asymptotic analysis, DP, Greedy, and Graph algorithms.',
      fileUrl: 'https://www.geeksforgeeks.org/gate-short-notes/',
      fileName: 'GFG_Algorithms_Short_Notes.html',
      content: `# GeeksforGeeks: Algorithms Short Notes Hub

Quick reference for Master Theorem, Sorting lower bounds, MST (Prim & Kruskal), Shortest Paths, and Dynamic Programming.`,
    },
    {
      title: 'GeeksforGeeks: Algorithms GATE CSE PYQs',
      description: 'Topic-wise solved GATE CSE previous year questions on Algorithms.',
      fileUrl: 'https://www.geeksforgeeks.org/algorithms-gate-cse-previous-year-questions/',
      fileName: 'GFG_Algorithms_GATE_PYQs.html',
      content: `# Algorithms — GATE PYQ Archive

Practice previous year GATE questions on Recurrences, Sorting, Graph Traversals, Greedy, and Dynamic Programming.`,
    },
  ]);

  add('Algorithms', 'Dynamic Programming', [
    {
      title: 'Solved GATE Examples: LCS & Matrix Chain DP',
      type: 'example',
      fileType: 'example',
      fileUrl: 'https://www.geeksforgeeks.org/algorithms-gate-cse-previous-year-questions/',
      fileName: 'GFG_DP_Solved_Examples',
      description: 'Worked recurrence tables for Longest Common Subsequence and Matrix Chain Multiplication.',
      content: `# Worked Examples: Dynamic Programming

## 1. Longest Common Subsequence (LCS)
For strings $X$ (length $m$) and $Y$ (length $n$):
$$L[i][j] = \\begin{cases} 0 & \\text{if } i=0 \\text{ or } j=0 \\\\ 1 + L[i-1][j-1] & \\text{if } X[i] = Y[j] \\\\ \\max(L[i-1][j], L[i][j-1]) & \\text{otherwise} \\end{cases}$$

## 2. Matrix Chain Multiplication
For matrices $A_1(p_0 \\times p_1), \\dots, A_n(p_{n-1} \\times p_n)$:
$$m[i][j] = \\min_{i \\le k < j} \\left( m[i][k] + m[k+1][j] + p_{i-1} p_k p_j \\right)$$`,
    },
  ]);

  // ====== 5. COMPUTER ORGANIZATION ======
  add('Computer Organization', null, [
    {
      title: 'GeeksforGeeks: Computer Organization & Architecture for GATE',
      description: 'Complete GATE COA guide covering instructions, pipelining, cache mapping, and I/O.',
      fileUrl: 'https://www.geeksforgeeks.org/computer-organization-and-architecture-coa-for-gate/',
      fileName: 'GFG_COA_GATE_Notes.html',
      content: `# GeeksforGeeks: COA for GATE

Covers machine instructions, addressing modes, ALU, control unit, memory hierarchy, cache mapping, and instruction pipelining.`,
    },
    {
      title: 'GeeksforGeeks: COA Complete Tutorial & PYQs',
      description: 'In-depth COA tutorial and previous year GATE CSE solved questions.',
      fileUrl: 'https://www.geeksforgeeks.org/computer-organization-architecture-gate-cse-previous-year-questions/',
      fileName: 'GFG_COA_GATE_PYQs.html',
      content: `# Computer Organization & Architecture — Tutorial & PYQs

Access detailed walkthroughs and solved GATE PYQs on cache hit ratio, AMAT, pipeline speedup, and addressing modes.`,
    },
  ]);

  add('Computer Organization', 'Memory Hierarchy & Cache', [
    {
      title: 'Solved GATE Examples: Cache Tag/Index/Offset & AMAT',
      type: 'example',
      fileType: 'example',
      fileUrl: 'https://www.geeksforgeeks.org/computer-organization-and-architecture-tutorial/',
      fileName: 'GFG_Cache_Memory_Tutorial',
      description: 'Numerical walkthroughs for direct-mapped, set-associative caches and multi-level AMAT.',
      content: `# Worked Examples: Cache Memory

## Example: Set-Associative Cache Tag Bits
Given: $32\\text{ KB}$ $2$-way set-associative cache, $64\\text{ B}$ block size, $32$-bit physical address:
1. Block offset bits: $\\log_2(64) = 6$ bits.
2. Total cache lines: $\\frac{32 \\times 1024}{64} = 512$ lines.
3. Number of sets: $\\frac{512}{2} = 256 = 2^8 \\implies$ Set index = $8$ bits.
4. Tag bits: $32 - 8 - 6 = 18$ bits.
5. Tag directory size (without valid/dirty bits): $512 \\times 18\\text{ bits} = 9216\\text{ bits}$.`,
    },
  ]);

  // ====== 6. OPERATING SYSTEMS ======
  add('Operating Systems', null, [
    {
      title: 'GeeksforGeeks: Operating System for GATE Exam',
      description: 'Official GeeksforGeeks GATE OS notes covering processes, scheduling, semaphores, deadlocks, and paging.',
      fileUrl: 'https://www.geeksforgeeks.org/operating-system-for-gate-exam/',
      fileName: 'GFG_Operating_Systems_GATE.html',
      content: `# GeeksforGeeks: Operating Systems for GATE

Complete topic-wise notes covering Process Management, CPU Scheduling, Synchronization, Deadlocks, Virtual Memory, and Disk Scheduling.`,
    },
    {
      title: 'GeeksforGeeks: Last Minute Notes — Operating Systems',
      description: 'Concise revision sheet for Operating Systems formulas, anomalies, and synchronization.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-operating-systems/',
      fileName: 'GFG_OS_LMN.html',
      content: `# Last Minute Notes — Operating Systems

Fast pre-exam checklist covering \`fork()\` counts, Round Robin, Peterson's algorithm, Banker's safety check, TLB EAT, and UNIX inodes.`,
    },
  ]);

  add('Operating Systems', 'Memory Management', [
    {
      title: 'Solved GATE Examples: Multi-Level Paging & TLB EAT',
      type: 'example',
      fileType: 'example',
      fileUrl: 'https://www.geeksforgeeks.org/operating-system-for-gate-exam/',
      fileName: 'GFG_OS_Paging_Examples',
      description: 'Step-by-step numericals on page table size, multi-level paging, and Effective Access Time.',
      content: `# Worked Examples: Paging & TLB

## Example: Effective Access Time
TLB hit ratio $h = 0.9$, TLB access time $t = 10\\text{ ns}$, Main memory access time $m = 100\\text{ ns}$:
$$\\text{EAT} = 0.9 \\times (10 + 100) + 0.1 \\times (10 + 200) = 99 + 21 = 120\\text{ ns}$$`,
    },
  ]);

  // ====== 7. DATABASE MANAGEMENT SYSTEMS ======
  add('Database Management Systems', null, [
    {
      title: 'GeeksforGeeks: Databases (DBMS) for GATE Exam',
      description: 'Official GeeksforGeeks GATE DBMS portal covering ER model, SQL, Normalization, B+ Trees, and Transactions.',
      fileUrl: 'https://www.geeksforgeeks.org/databases-dbms-for-gate-exam/',
      fileName: 'GFG_DBMS_GATE_Notes.html',
      content: `# GeeksforGeeks: DBMS for GATE Exam

Full GATE syllabus notes on ER diagrams, Relational Algebra, SQL, Functional Dependencies, Normalization, Transactions, and Indexing.`,
    },
    {
      title: 'GeeksforGeeks: Last Minute Notes — DBMS',
      description: 'High-yield GeeksforGeeks revision sheet for Normal Forms, Serializability, and 2PL.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-dbms/',
      fileName: 'GFG_DBMS_LMN.html',
      content: `# Last Minute Notes — DBMS

Quick review of 1NF/2NF/3NF/BCNF, lossless join check, conflict vs view serializability, Strict 2PL, and B+ tree order math.`,
    },
  ]);

  add('Database Management Systems', 'Normalization', [
    {
      title: 'Solved GATE Examples: Candidate Keys & Normal Forms',
      type: 'example',
      fileType: 'example',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-dbms/',
      fileName: 'GFG_Normalization_Examples',
      description: 'Worked examples for finding candidate keys and highest normal form (2NF vs 3NF vs BCNF).',
      content: `# Worked Examples: Candidate Keys & Normalization

## Example: Finding Candidate Keys
Given $R(A, B, C, D)$ with $F = \\{A \\to B, B \\to C, C \\to D\\}$:
- Attributes missing on the RHS: $A$ must be in every candidate key.
- Compute closure $A^+ = \\{A, B, C, D\\} = R$.
- Therefore, **$\\{A\\}$ is the unique candidate key**.
- $B \\to C$: $B$ is not a superkey and $C$ is non-prime $\\implies$ violates 3NF. Since $|\\{A\\}| = 1$, no partial dependency exists $\\implies$ highest normal form is **2NF**.`,
    },
  ]);

  // ====== 8. COMPUTER NETWORKS ======
  add('Computer Networks', null, [
    {
      title: 'GeeksforGeeks: Last Minute Notes — Computer Networks',
      description: 'Official GeeksforGeeks LMN covering OSI/TCP-IP, Sliding Window, CIDR Subnetting, TCP & Application Protocols.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-computer-networks/',
      fileName: 'GFG_CN_LMN.html',
      content: `# GeeksforGeeks: Last Minute Notes — Computer Networks

Covers Stop-and-Wait, Go-Back-N, Selective Repeat efficiency, CSMA/CD minimum frame size, IPv4 CIDR subnetting, and TCP congestion control.`,
    },
    {
      title: 'GeeksforGeeks: Computer Networks GATE CSE PYQs',
      description: 'Solved GATE CSE previous year questions on Subnetting, Routing, TCP, and Data Link protocols.',
      fileUrl: 'https://www.geeksforgeeks.org/computer-networks-gate-cse-previous-year-questions/',
      fileName: 'GFG_CN_GATE_PYQs.html',
      content: `# Computer Networks — GATE PYQ Archive

Practice previous year GATE questions on CIDR, CRC, Sliding Window throughput, and TCP slow start / AIMD.`,
    },
  ]);

  add('Computer Networks', 'Network Layer', [
    {
      title: 'Solved GATE Examples: CIDR Subnetting & Supernetting',
      type: 'example',
      fileType: 'example',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-for-computer-networks/',
      fileName: 'GFG_CIDR_Subnetting_Guide',
      description: 'Worked CIDR block splitting, broadcast ID, and router longest-prefix-match problems.',
      content: `# Worked Examples: CIDR Subnetting

## Example: Splitting \`192.168.10.0/24\` into 4 Equal Subnets
- Borrow $2$ bits $\\implies$ new mask is \`/26\` (\`255.255.255.192\`).
- Block size $= 2^{32 - 26} = 64$ addresses ($62$ usable hosts per subnet):
  - Subnet 1: \`192.168.10.0/26\` (Usable: \`.1\` to \`.62\`, Broadcast: \`.63\`)
  - Subnet 2: \`192.168.10.64/26\` (Usable: \`.65\` to \`.126\`, Broadcast: \`.127\`)
  - Subnet 3: \`192.168.10.128/26\` (Usable: \`.129\` to \`.190\`, Broadcast: \`.191\`)
  - Subnet 4: \`192.168.10.192/26\` (Usable: \`.193\` to \`.254\`, Broadcast: \`.255\`)`,
    },
  ]);

  // ====== 9. THEORY OF COMPUTATION ======
  add('Theory of Computation', null, [
    {
      title: 'GeeksforGeeks: Theory of Computation Complete Tutorial',
      description: 'Comprehensive GeeksforGeeks TOC tutorial covering DFA, NFA, CFG, PDA, Turing Machines, and Undecidability.',
      fileUrl: 'https://www.geeksforgeeks.org/theory-of-computation-tutorials/',
      fileName: 'GFG_TOC_Tutorial.html',
      content: `# GeeksforGeeks: Theory of Computation Tutorial

Covers Finite Automata, Regular Expressions, Pumping Lemma, Context-Free Grammars, Pushdown Automata, Turing Machines, and Decidability.`,
    },
    {
      title: 'GeeksforGeeks: Last Minute Notes — Theory of Computation',
      description: 'Quick-revision table of closure properties, decidability, and Chomsky hierarchy.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-theory-of-computation/',
      fileName: 'GFG_TOC_LMN.html',
      content: `# Last Minute Notes — Theory of Computation

Fast check of Regular vs DCFL vs CFL vs Recursive vs RE closure and decidability rules.`,
    },
    {
      title: 'GeeksforGeeks: TOC GATE CSE PYQs',
      description: 'Solved GATE CSE previous year questions on DFA minimization, CFLs, and Rice\'s theorem.',
      fileUrl: 'https://www.geeksforgeeks.org/theory-of-computation-gate-cse-previous-year-questions/',
      fileName: 'GFG_TOC_GATE_PYQs.html',
      content: `# TOC — GATE PYQ Archive

Practice previous year GATE questions on state minimization, Pumping Lemma, and Undecidability.`,
    },
  ]);

  // ====== 10. COMPILER DESIGN ======
  add('Compiler Design', null, [
    {
      title: 'GeeksforGeeks: Compiler Design for GATE Exam',
      description: 'Official GeeksforGeeks GATE Compiler Design portal covering Lexical, LL/LR Parsing, SDT, and Optimization.',
      fileUrl: 'https://www.geeksforgeeks.org/compiler-design-for-gate-exam/',
      fileName: 'GFG_Compiler_Design_GATE.html',
      content: `# GeeksforGeeks: Compiler Design for GATE

Covers compiler phases, regular-expression lexers, FIRST/FOLLOW, LL(1), SLR(1)/LALR(1)/CLR(1), SDT, and Three-Address Code.`,
    },
    {
      title: 'GeeksforGeeks: Last Minute Notes — Compiler Design',
      description: 'Rapid revision notes on parser conflicts, S/L-attributed SDTs, and SSA/liveness optimization.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-compiler-design/',
      fileName: 'GFG_Compiler_Design_LMN.html',
      content: `# Last Minute Notes — Compiler Design

Quick comparison of LL(1), SLR(1), LALR(1), CLR(1), basic block leaders, and register allocation.`,
    },
  ]);

  add('Compiler Design', 'Top-Down Parsing (LL)', [
    {
      title: 'Solved GATE Examples: Computing FIRST & FOLLOW Sets',
      type: 'example',
      fileType: 'example',
      fileUrl: 'https://www.geeksforgeeks.org/compiler-design-for-gate-exam/',
      fileName: 'GFG_Parsing_Examples',
      description: 'Worked grammar example showing left recursion elimination and FIRST/FOLLOW computation.',
      content: `# Worked Examples: FIRST & FOLLOW

Given grammar:
- $E \\to T E'$
- $E' \\to + T E' \\mid \\epsilon$
- $T \\to F T'$
- $T' \\to * F T' \\mid \\epsilon$
- $F \\to (E) \\mid \\text{id}$

## Computed Sets
- $\\text{FIRST}(F) = \\text{FIRST}(T) = \\text{FIRST}(E) = \\{(, \\text{id}\\}$
- $\\text{FIRST}(E') = \\{+, \\epsilon\\}$, $\\text{FIRST}(T') = \\{*, \\epsilon\\}$
- $\\text{FOLLOW}(E) = \\text{FOLLOW}(E') = \\{\\$, )\\}$
- $\\text{FOLLOW}(T) = \\text{FOLLOW}(T') = \\{+, \\$, )\\}$`,
    },
  ]);

  // ====== 11. DIGITAL LOGIC ======
  add('Digital Logic', null, [
    {
      title: 'GeeksforGeeks: Digital Logic for GATE Exam',
      description: 'Complete GeeksforGeeks GATE Digital Logic notes covering Boolean algebra, K-Maps, MUX, and Flip-Flops.',
      fileUrl: 'https://www.geeksforgeeks.org/digital-logic-for-gate-exam/',
      fileName: 'GFG_Digital_Logic_GATE.html',
      content: `# GeeksforGeeks: Digital Logic for GATE

Covers Number Systems, Logic Gates, K-Map Minimization, Combinational Circuits, Latches, Flip-Flops, and Synchronous Counters.`,
    },
    {
      title: 'GeeksforGeeks: Last Minute Notes — Digital Electronics',
      description: 'High-yield formula sheet for NAND/NOR gate counts, MUX implementation, and excitation tables.',
      fileUrl: 'https://www.geeksforgeeks.org/last-minute-notes-digital-electronics/',
      fileName: 'GFG_Digital_Logic_LMN.html',
      content: `# Last Minute Notes — Digital Electronics

Quick checklist for universal gate counts, 2's complement overflow, flip-flop characteristic equations, and mod-$N$ counters.`,
    },
  ]);

  // ====== 12. GENERAL APTITUDE ======
  add('General Aptitude', null, [
    {
      title: 'GeeksforGeeks: Quantitative & Verbal Aptitude Practice Hub',
      description: 'Official GeeksforGeeks Aptitude portal with solved examples on Percentages, Time-Work, Permutations, and Verbal Reasoning.',
      fileUrl: 'https://www.geeksforgeeks.org/aptitude-question-and-answers/',
      fileName: 'GFG_General_Aptitude_Hub.html',
      content: `# GeeksforGeeks: General Aptitude Hub

General Aptitude accounts for **15 marks** (15% of the GATE CSE paper). Use this guide alongside the topic formula sheets for quick, high-accuracy scoring.`,
    },
    {
      title: 'GeeksforGeeks: GATE Short Notes & Aptitude Reference',
      description: 'Quick-reference GATE index covering General Aptitude and core CS formula sheets.',
      fileUrl: 'https://www.geeksforgeeks.org/gate-short-notes/',
      fileName: 'GFG_GATE_Short_Notes.html',
      content: `# GATE Short Notes Reference

Review key quantitative identities, syllogisms, and analytical reasoning tips before attempting full-length mock tests.`,
    },
  ]);

  return extras;
};

module.exports = buildExtraMaterials;
