/**
 * Complete GATE CSE Study Materials covering every topic across all 12 subjects.
 * Returns an array of material objects ready for StudyMaterial.create().
 */
const buildMaterials = (subjects, createdTopics) => {
  const materials = [];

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
      materials.push({
        subject: sub._id,
        topic: top ? top._id : undefined,
        uploadedBy: sub.faculty,
        order: item.order || idx + 1,
        type: item.type || 'notes',
        fileType: item.fileType || item.type || 'notes',
        title: item.title,
        description: item.description,
        content: item.content,
      });
    });
  };

  // ====== 1. ENGINEERING MATHEMATICS ======
  add('Engineering Mathematics', 'Linear Algebra', [
    {
      title: 'Matrices, Rank & Linear Systems',
      type: 'notes',
      description: 'Rank-nullity theorem, consistency of AX = B, and Gaussian elimination',
      content: `# Linear Algebra: Matrices & Systems of Equations

## 1. Matrix Rank & Consistency
For a system $AX = B$ where $A$ is an $m \\times n$ matrix:
- **Consistent (Unique Solution)**: $\\text{rank}(A) = \\text{rank}([A|B]) = n$
- **Consistent (Infinite Solutions)**: $\\text{rank}(A) = \\text{rank}([A|B]) < n$
- **Inconsistent (No Solution)**: $\\text{rank}(A) \\neq \\text{rank}([A|B])$

## 2. Homogeneous System $AX = 0$
- Always consistent (trivial solution $X = 0$ always exists).
- Non-trivial solutions exist iff $\\text{rank}(A) < n$ (for square $A$, iff $\\det(A) = 0$).

## 3. Rank-Nullity Theorem
$$\\text{Rank}(A) + \\text{Nullity}(A) = n \\text{ (number of columns)}$$`,
    },
    {
      title: 'Eigenvalues, Eigenvectors & Cayley-Hamilton Formula Sheet',
      type: 'formula',
      description: 'Essential eigenvalue properties and spectral identities for GATE',
      content: `# Eigenvalues & Eigenvectors Formula Sheet

## Core Properties
- Characteristic equation: $\\det(A - \\lambda I) = 0$
- **Sum of eigenvalues** = $\\text{Trace}(A) = \\sum a_{ii}$
- **Product of eigenvalues** = $\\det(A)$
- If $\\lambda$ is an eigenvalue of $A$, then:
  - $k\\lambda$ is an eigenvalue of $kA$
  - $\\lambda^m$ is an eigenvalue of $A^m$
  - $1/\\lambda$ is an eigenvalue of $A^{-1}$ (if $\\det(A) \\neq 0$)
  - $\\lambda + k$ is an eigenvalue of $A + kI$

## Special Matrices
- **Symmetric / Hermitian**: All eigenvalues are real; eigenvectors of distinct eigenvalues are orthogonal.
- **Skew-Symmetric**: Eigenvalues are $0$ or purely imaginary.
- **Orthogonal ($A^T A = I$)**: $|\\lambda| = 1$.
- **Idempotent ($A^2 = A$)**: Eigenvalues are only $0$ or $1$.`,
    },
  ]);

  add('Engineering Mathematics', 'Calculus', [
    {
      title: 'Limits, Continuity, Maxima & Integrals',
      type: 'notes',
      description: 'L\'Hopital rule, Taylor series, Rolle/Lagrange MVT, and definite integrals',
      content: `# Calculus for GATE CSE

## 1. Standard Limits
- $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$, $\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1$
- $\\lim_{x \\to 0} (1 + x)^{1/x} = e$, $\\lim_{n \\to \\infty} (1 + a/n)^n = e^a$
- **L'Hôpital's Rule**: For $0/0$ or $\\infty/\\infty$ forms, differentiate numerator and denominator separately.

## 2. Mean Value Theorems
- **Rolle's Theorem**: If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, then $\\exists c \\in (a,b)$ with $f'(c) = 0$.
- **Lagrange MVT**: $f'(c) = \\frac{f(b) - f(a)}{b - a}$.

## 3. Maxima & Minima
- Critical points where $f'(x) = 0$ or $f'(x)$ is undefined.
- Second derivative test: $f''(c) > 0 \\Rightarrow$ local minimum; $f''(c) < 0 \\Rightarrow$ local maximum.`,
    },
  ]);

  add('Engineering Mathematics', 'Probability & Statistics', [
    {
      title: 'Conditional Probability, Bayes Theorem & Distributions',
      type: 'notes',
      description: 'Discrete & continuous distributions, expectation, variance, and Bayes rule',
      content: `# Probability & Statistics

## 1. Axioms & Bayes' Theorem
- $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$
- $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$
- **Bayes' Theorem**: $P(A_i|B) = \\frac{P(B|A_i)P(A_i)}{\\sum_j P(B|A_j)P(A_j)}$

## 2. Expectation & Variance
- $E[aX + b] = aE[X] + b$
- $\\text{Var}(X) = E[X^2] - (E[X])^2$
- $\\text{Var}(aX + b) = a^2 \\text{Var}(X)$

## 3. Standard Distributions
| Distribution | Mean | Variance |
|---|---|---|
| Binomial $B(n, p)$ | $np$ | $np(1-p)$ |
| Poisson($\\lambda$) | $\\lambda$ | $\\lambda$ |
| Geometric($p$) | $1/p$ | $(1-p)/p^2$ |
| Uniform $[a,b]$ | $(a+b)/2$ | $(b-a)^2/12$ |
| Exponential($\\lambda$) | $1/\\lambda$ | $1/\\lambda^2$ |`,
    },
  ]);

  add('Engineering Mathematics', 'Numerical Methods', [
    {
      title: 'Root Finding & Numerical Integration Rules',
      type: 'formula',
      description: 'Bisection, Newton-Raphson, Trapezoidal and Simpson\'s 1/3 rule',
      content: `# Numerical Methods Quick Guide

## 1. Root Finding Methods
- **Bisection Method**: Linear convergence, guaranteed if $f(a) \\cdot f(b) < 0$.
- **Newton-Raphson**: $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ (Quadratic convergence, order 2).
- **Secant Method**: Order of convergence $\\approx 1.618$.

## 2. Numerical Integration ($h = \\frac{b-a}{n}$)
- **Trapezoidal Rule**: $\\frac{h}{2}[y_0 + 2(y_1 + \\dots + y_{n-1}) + y_n]$ (exact for degree $\\le 1$)
- **Simpson's 1/3 Rule** ($n$ even): $\\frac{h}{3}[y_0 + 4(y_1 + y_3 + \\dots) + 2(y_2 + y_4 + \\dots) + y_n]$ (exact for degree $\\le 3$)`,
    },
  ]);

  add('Engineering Mathematics', 'Differential Equations', [
    {
      title: 'First-Order & Constant-Coefficient Linear ODEs',
      type: 'notes',
      description: 'Integrating factor, exact equations, and auxiliary equation roots',
      content: `# Ordinary Differential Equations

## 1. First-Order Linear ODE
Form: $\\frac{dy}{dx} + P(x)y = Q(x)$
- **Integrating Factor (IF)**: $\\mu(x) = e^{\\int P(x)\\,dx}$
- **General Solution**: $y \\cdot \\mu(x) = \\int Q(x)\\mu(x)\\,dx + C$

## 2. Second-Order Homogeneous ODE with Constant Coefficients
Form: $ay'' + by' + cy = 0$, Auxiliary equation: $am^2 + bm + c = 0$
- **Real & Distinct roots $m_1, m_2$**: $y = C_1 e^{m_1 x} + C_2 e^{m_2 x}$
- **Real & Equal roots $m$**: $y = (C_1 + C_2 x) e^{mx}$
- **Complex roots $\\alpha \\pm i\\beta$**: $y = e^{\\alpha x}(C_1 \\cos \\beta x + C_2 \\sin \\beta x)$`,
    },
  ]);

  // ====== 2. DISCRETE MATHEMATICS ======
  add('Discrete Mathematics', 'Propositional & First-Order Logic', [
    {
      title: 'Propositional Equivalences & Quantifier Logic',
      type: 'notes',
      description: 'Implication identities, De Morgan laws, tautologies, and FOL rules',
      content: `# Propositional & First-Order Logic

## 1. Key Logical Equivalences
- $P \\to Q \\equiv \\neg P \\lor Q \\equiv \\neg Q \\to \\neg P$ (Contrapositive)
- $P \\leftrightarrow Q \\equiv (P \\to Q) \\land (Q \\to P)$
- **De Morgan's Laws**: $\\neg(P \\land Q) \\equiv \\neg P \\lor \\neg Q$; $\\neg(P \\lor Q) \\equiv \\neg P \\land \\neg Q$

## 2. Quantifier Negation
- $\\neg \\forall x\\, P(x) \\equiv \\exists x\\, \\neg P(x)$
- $\\neg \\exists x\\, P(x) \\equiv \\forall x\\, \\neg P(x)$
- Beware of quantifier order: $\\exists y \\forall x\\, P(x,y) \\implies \\forall x \\exists y\\, P(x,y)$, but the converse is NOT always true!`,
    },
  ]);

  add('Discrete Mathematics', 'Sets, Relations & Functions', [
    {
      title: 'Equivalence Relations, Posets, Lattices & Counting Functions',
      type: 'notes',
      description: 'Reflexive/symmetric/antisymmetric relations, Hasse diagrams, and function counts',
      content: `# Sets, Relations & Functions

## 1. Relations on a Set of Size $n$
- Total relations: $2^{n^2}$
- Reflexive relations: $2^{n^2 - n}$
- Symmetric relations: $2^{n(n+1)/2}$
- Antisymmetric relations: $2^n \\cdot 3^{n(n-1)/2}$
- **Equivalence Relation**: Reflexive + Symmetric + Transitive (partitions set; count = Bell number $B_n$).
- **Partial Order (Poset)**: Reflexive + Antisymmetric + Transitive.

## 2. Functions from Set $A$ ($|A|=m$) to Set $B$ ($|B|=n$)
- Total functions: $n^m$
- Injective (1-to-1) functions ($m \\le n$): $\\frac{n!}{(n-m)!}$
- Bijective functions ($m = n$): $n!$
- Surjective (onto) functions ($m \\ge n$): $\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} (n-k)^m$`,
    },
  ]);

  add('Discrete Mathematics', 'Combinatorics & Recurrences', [
    {
      title: 'Pigeonhole Principle, Inclusion-Exclusion & Recurrences',
      type: 'notes',
      description: 'Counting strategies, derangements, and linear recurrence solutions',
      content: `# Combinatorics & Recurrence Relations

## 1. Pigeonhole Principle
If $N$ objects are placed into $k$ boxes, at least one box contains $\\lceil N/k \\rceil$ objects.
To guarantee at least $r$ objects in one box: $N = k(r - 1) + 1$.

## 2. Stars and Bars
Number of non-negative integer solutions to $x_1 + x_2 + \\dots + x_k = n$:
$$\\binom{n + k - 1}{k - 1}$$
Positive integer solutions ($x_i \\ge 1$): $\\binom{n - 1}{k - 1}$.

## 3. Derangements ($D_n$)
Permutations of $n$ elements with no fixed point:
$$D_n = n! \\sum_{i=0}^{n} \\frac{(-1)^i}{i!}$$`,
    },
  ]);

  add('Discrete Mathematics', 'Graph Theory', [
    {
      title: 'Graph Properties, Planar Graphs & Euler/Hamilton Theorems',
      type: 'notes',
      description: 'Handshaking lemma, Euler formula, bipartite graphs, and chromatic numbers',
      content: `# Graph Theory for GATE CSE

## 1. Fundamental Theorems
- **Handshaking Lemma**: $\\sum_{v \\in V} \\deg(v) = 2|E|$ (number of odd-degree vertices is always even).
- **Tree**: Connected acyclic graph with $|V|$ vertices has exactly $|V| - 1$ edges.

## 2. Eulerian vs Hamiltonian
- **Euler Circuit**: Exists iff connected and every vertex has **even** degree.
- **Euler Path**: Exists iff connected and at most **2** vertices have odd degree.
- **Hamiltonian Cycle**: Visits every vertex once (NP-Complete to decide in general).

## 3. Planar Graphs
- **Euler's Formula**: $V - E + F = 2$ (for connected planar graphs).
- Simple planar graph with $V \\ge 3$: $E \\le 3V - 6$ (if triangle-free: $E \\le 2V - 4$).
- Non-planar minimal graphs (Kuratowski): $K_5$ and $K_{3,3}$.
- **Four Color Theorem**: Every planar graph is $4$-colorable ($\\chi(G) \\le 4$).`,
    },
  ]);

  add('Discrete Mathematics', 'Group Theory', [
    {
      title: 'Groups, Subgroups, Cyclic Groups & Lagrange Theorem',
      type: 'notes',
      description: 'Closure, associativity, identity, inverse, Abelian groups, and cosets',
      content: `# Group Theory

## 1. Algebraic Hierarchy
1. **Groupoid**: Closure
2. **Semigroup**: Closure + Associativity
3. **Monoid**: Semigroup + Identity element
4. **Group**: Monoid + Inverse for every element
5. **Abelian Group**: Group + Commutativity

## 2. Key GATE Facts
- Identity element and inverses in a group are unique.
- **Lagrange's Theorem**: If $H$ is a subgroup of finite group $G$, then $|H|$ divides $|G|$.
- Every group of **prime order** $p$ is cyclic and Abelian, and has only trivial subgroups ($\\{e\\}$ and $G$).
- Order of an element $a$ divides $|G|$, and $a^{|G|} = e$.`,
    },
  ]);

  // ====== 3. PROGRAMMING & DATA STRUCTURES ======
  add('Programming & Data Structures', 'C Programming Basics', [
    {
      title: 'Pointers, Storage Classes & Recursion in C',
      type: 'notes',
      description: 'Pointer arithmetic, static/extern variables, call-by-value vs pointer, recursion trees',
      content: `# C Programming Basics for GATE

## 1. Storage Classes
- \`auto\`: Local scope, garbage initial value, stack memory.
- \`static\`: Local or file scope, initialized to \`0\` once, persists across function calls.
- \`extern\`: Global linkage across multiple source files.
- \`register\`: Hints compiler to store in CPU register (cannot take address with \`&\`).

## 2. Pointers & Precedence
- \`*p++\` increments pointer \`p\` (returns old \`*p\`), whereas \`(*p)++\` increments the pointed value.
- \`int (*p)[10]\` is a pointer to an array of 10 ints; \`int *p[10]\` is an array of 10 int pointers.
- C strictly uses **call by value**; pass pointers to mutate caller variables.`,
    },
  ]);

  add('Programming & Data Structures', 'Arrays and Strings', [
    {
      title: 'Row-Major & Column-Major Addressing Formulas',
      type: 'formula',
      description: '2D array address calculation and C string null-termination pitfalls',
      content: `# Arrays & Strings Memory Layout

## 2D Array Address Calculation
For array \`A[M][N]\` with base address $B$ and element size $W$ bytes (0-indexed):
- **Row-Major (C/C++/Java)**:
  $$\\text{Addr}(A[i][j]) = B + (i \\times N + j) \\times W$$
- **Column-Major (Fortran/MATLAB)**:
  $$\\text{Addr}(A[i][j]) = B + (j \\times M + i) \\times W$$

## C Strings
- Terminated by \`'\\0'\` (ASCII 0).
- \`sizeof("GATE")\` = 5 bytes, whereas \`strlen("GATE")\` = 4.`,
    },
  ]);

  add('Programming & Data Structures', 'Linked Lists', [
    {
      title: 'Singly, Doubly & Circular Linked Lists Complexity',
      type: 'notes',
      description: 'Insertion, deletion, reversal, middle element, and Floyd cycle detection',
      content: `# Linked Lists

## Operation Complexities (Singly Linked List with head pointer)
- Insert at head: $O(1)$
- Insert at tail (without tail pointer): $O(n)$ (with tail pointer: $O(1)$)
- Delete given only pointer to node (not last node): Copy next node data and delete next in $O(1)$!
- **Doubly Linked List**: Deletion of a given node pointer takes $O(1)$ without needing traversal.

## Key Algorithms
- **Reversal**: Iterative 3-pointer (\`prev\`, \`curr\`, \`next\`) in $O(n)$ time, $O(1)$ space.
- **Cycle Detection**: Floyd's slow & fast pointer algorithm in $O(n)$ time, $O(1)$ space.`,
    },
  ]);

  add('Programming & Data Structures', 'Stacks and Queues', [
    {
      title: 'Expression Conversion & Circular Queue Formulas',
      type: 'notes',
      description: 'Infix to postfix conversion, balanced parentheses, and circular queue indexing',
      content: `# Stacks & Queues

## 1. Stack Applications
- Infix $\\to$ Postfix / Prefix conversion ($O(n)$ using operator stack).
- Postfix evaluation: Scan left to right; push operands, pop two operands on operator.
- Function call stack, DFS traversal, Undo/Redo, Next Greater Element.

## 2. Circular Queue (Size $N$)
- Enqueue: \`rear = (rear + 1) % N\`
- Dequeue: \`front = (front + 1) % N\`
- Full condition (sacrificing 1 slot): \`(rear + 1) % N == front\`
- Queue using 2 stacks: Amortized $O(1)$ per operation.`,
    },
  ]);

  add('Programming & Data Structures', 'Trees', [
    {
      title: 'Binary Trees, BST & AVL Trees Complete Notes',
      type: 'notes',
      description: 'Traversals, Catalans, BST properties, and AVL rotation & height bounds',
      content: `# Trees, BST & AVL Trees

## 1. Binary Tree Identities
- Max nodes at level $i$ (root at 0): $2^i$
- Max nodes in binary tree of height $h$: $2^{h+1} - 1$
- Leaf nodes $L$ and degree-2 nodes $I_2$: $L = I_2 + 1$
- Number of distinct unlabeled binary trees with $n$ nodes = Catalan number $C_n = \\frac{1}{n+1}\\binom{2n}{n}$

## 2. Traversals
- **Preorder** + **Inorder** uniquely determines a binary tree (same for Postorder + Inorder).
- **Inorder** traversal of a BST yields elements in sorted ascending order.

## 3. AVL Trees
- Balance factor $\\in \\{-1, 0, +1\\}$.
- Minimum nodes of height $h$: $N(h) = N(h-1) + N(h-2) + 1$ ($N(0)=1, N(1)=2$).
- Rotations: LL, RR (single), LR, RL (double). Search/Insert/Delete = $O(\\log n)$.`,
    },
  ]);

  add('Programming & Data Structures', 'Hashing', [
    {
      title: 'Hashing, Chaining & Open Addressing',
      type: 'notes',
      description: 'Load factor, uniform hashing analysis, linear/quadratic probing, double hashing',
      content: `# Hashing & Collision Resolution

## 1. Load Factor $\\alpha = n / m$
($n$ = keys, $m$ = table size)
- **Separate Chaining**: Expected unsuccessful search = $1 + \\alpha$, successful search = $1 + \\alpha/2$.
- **Open Addressing** ($\\alpha < 1$):
  - **Linear Probing**: $h(k, i) = (h'(k) + i) \\bmod m$ → suffers from **primary clustering**.
  - **Quadratic Probing**: $h(k, i) = (h'(k) + c_1 i + c_2 i^2) \\bmod m$ → suffers from **secondary clustering**.
  - **Double Hashing**: $h(k, i) = (h_1(k) + i \\cdot h_2(k)) \\bmod m$ → avoids clustering if $\\gcd(h_2(k), m) = 1$.`,
    },
  ]);

  add('Programming & Data Structures', 'Heaps', [
    {
      title: 'Binary Heaps, Heapify & Priority Queues',
      type: 'notes',
      description: 'Array representation, O(n) build-heap proof, extract-max, and heap sort',
      content: `# Binary Heaps

## Array Representation (0-indexed)
- Parent of $i$: $\\lfloor (i - 1) / 2 \\rfloor$
- Left child: $2i + 1$, Right child: $2i + 2$

## Complexities
- **Find Max / Min**: $O(1)$
- **Insert / Extract-Max / Increase-Key**: $O(\\log n)$
- **Build-Heap (Bottom-Up)**: $O(n)$ (sum $\\sum_{h=0}^{\\log n} \\frac{n}{2^{h+1}} \\cdot O(h) = O(n)$)
- **Heap Sort**: $O(n \\log n)$ worst case, in-place ($O(1)$ extra space), **not stable**.`,
    },
  ]);

  // ====== 4. ALGORITHMS ======
  add('Algorithms', 'Complexity Analysis', [
    {
      title: 'Asymptotic Notations & Master Theorem',
      type: 'formula',
      description: 'Big-O, Omega, Theta definitions and all 3 cases of Master Theorem',
      content: `# Asymptotic Analysis & Master Theorem

## 1. Master Theorem
For $T(n) = aT(n/b) + f(n)$ where $a \\ge 1, b > 1$, let $c_{\\text{crit}} = \\log_b a$:
1. **Case 1**: If $f(n) = O(n^{c_{\\text{crit}} - \\epsilon})$ for $\\epsilon > 0 \\implies T(n) = \\Theta(n^{\\log_b a})$.
2. **Case 2**: If $f(n) = \\Theta(n^{c_{\\text{crit}}} \\log^k n)$ for $k \\ge 0 \\implies T(n) = \\Theta(n^{\\log_b a} \\log^{k+1} n)$.
3. **Case 3**: If $f(n) = \\Omega(n^{c_{\\text{crit}} + \\epsilon})$ and $a f(n/b) \\le c f(n)$ ($c < 1$) $\\implies T(n) = \\Theta(f(n))$.

## 2. Common Recurrences
- Binary Search: $T(n) = T(n/2) + O(1) \\implies \\Theta(\\log n)$
- Merge Sort: $T(n) = 2T(n/2) + \\Theta(n) \\implies \\Theta(n \\log n)$
- Strassen's Matrix Mult: $T(n) = 7T(n/2) + \\Theta(n^2) \\implies \\Theta(n^{\\log_2 7}) \\approx \\Theta(n^{2.81})$`,
    },
  ]);

  add('Algorithms', 'Sorting Algorithms', [
    {
      title: 'Comparison & Non-Comparison Sorting Summary',
      type: 'notes',
      description: 'Best/avg/worst time, space, stability, and Ω(n log n) lower bound',
      content: `# Sorting Algorithms Comparison

| Algorithm | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Insertion Sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes |
| Merge Sort | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | $O(n)$ | Yes |
| Quick Sort | $O(n \\log n)$ | $O(n \\log n)$ | $O(n^2)$ | $O(\\log n)$ | No |
| Heap Sort | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | $O(1)$ | No |
| Counting Sort | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | Yes |

- **Lower Bound**: Any comparison-based sort requires $\\Omega(n \\log n)$ comparisons in the worst case (decision tree has $n!$ leaves).`,
    },
  ]);

  add('Algorithms', 'Searching', [
    {
      title: 'Binary Search & Order Statistics',
      type: 'notes',
      description: 'Binary search invariants, rotated arrays, and randomized Quickselect',
      content: `# Searching & Order Statistics

- **Linear Search**: $O(n)$ — works on unsorted arrays.
- **Binary Search**: $O(\\log n)$ — requires monotonic / sorted predicate.
- **Quickselect (k-th smallest)**: Expected $O(n)$, Worst-case $O(n^2)$ (or deterministic $O(n)$ via Median-of-Medians).`,
    },
  ]);

  add('Algorithms', 'Graph Algorithms', [
    {
      title: 'BFS, DFS, Shortest Paths & MST Complete Guide',
      type: 'notes',
      description: 'Kruskal, Prim, Dijkstra, Bellman-Ford, Floyd-Warshall, and Topological Sort',
      content: `# Graph Algorithms for GATE

## 1. Traversals ($O(V + E)$ with adjacency list)
- **BFS**: Shortest path in unweighted graphs; uses Queue.
- **DFS**: Cycle detection, topological sort (DAG), strongly connected components (Kosaraju/Tarjan), articulation points.

## 2. Minimum Spanning Tree (MST)
- **Kruskal's**: Sort edges + Disjoint Set Union $\\implies O(E \\log E)$.
- **Prim's**: Greedy vertex expansion + Binary Heap $\\implies O((V + E) \\log V)$.
- **Cut Property**: The minimum-weight edge crossing any cut is safe for the MST.

## 3. Shortest Paths
- **Dijkstra** (non-negative weights): $O((V + E) \\log V)$
- **Bellman-Ford** (handles negative edges, detects negative cycles): $O(VE)$
- **Floyd-Warshall** (All-Pairs Shortest Path DP): $O(V^3)$`,
    },
  ]);

  add('Algorithms', 'Dynamic Programming', [
    {
      title: 'Classic DP Problems & State Transitions',
      type: 'notes',
      description: '0/1 Knapsack, LCS, Matrix Chain Multiplication, Edit Distance',
      content: `# Dynamic Programming Patterns

## Requirements for DP
1. **Optimal Substructure**: Optimal solution can be built from optimal sub-solutions.
2. **Overlapping Subproblems**: Subproblems repeat and are memoized/tabulated.

## Classic Complexity Table
- **0/1 Knapsack**: $O(nW)$ (pseudo-polynomial)
- **Longest Common Subsequence (LCS)**: $O(mn)$
- **Matrix Chain Multiplication**: $O(n^3)$ time, $O(n^2)$ space
- **All-Pairs Shortest Path (Floyd-Warshall)**: $O(V^3)$`,
    },
  ]);

  add('Algorithms', 'Greedy Algorithms', [
    {
      title: 'Greedy Choice Property, Huffman Coding & Activity Selection',
      type: 'notes',
      description: 'Activity selection, fractional knapsack, Huffman prefix codes',
      content: `# Greedy Algorithms

## Key Problems
- **Activity Selection**: Sort by earliest **finish time** $\\implies O(n \\log n)$.
- **Fractional Knapsack**: Sort by descending **value/weight ratio** $\\implies O(n \\log n)$.
- **Huffman Coding**: Optimal variable-length prefix code; build binary tree by repeatedly merging the two lowest-frequency nodes using a Min-Heap $\\implies O(n \\log n)$.`,
    },
  ]);

  add('Algorithms', 'Divide and Conquer', [
    {
      title: 'Divide and Conquer Paradigm & Applications',
      type: 'notes',
      description: 'Divide, Conquer, Combine steps with Merge Sort, Quick Sort, and Karatsuba',
      content: `# Divide & Conquer

1. **Divide** problem into smaller independent subproblems.
2. **Conquer** subproblems recursively.
3. **Combine** subproblem results.

- **Karatsuba Integer Multiplication**: $3$ multiplications instead of $4 \\implies O(n^{\\log_2 3}) \\approx O(n^{1.585})$.
- **Closest Pair of Points**: $O(n \\log n)$ using x-sorted split and 7-neighbor strip check.`,
    },
  ]);

  // ====== 5. COMPUTER ORGANIZATION ======
  add('Computer Organization', 'Machine Instructions & Addressing', [
    {
      title: 'Instruction Formats, Addressing Modes & RISC vs CISC',
      type: 'notes',
      description: '0/1/2/3-address instructions, effective address calculation, RISC principles',
      content: `# Machine Instructions & Addressing Modes

## Addressing Modes
- **Immediate**: Operand is inside instruction (\`ADD R1, #5\`).
- **Register**: Operand is in CPU register.
- **Direct (Absolute)**: Instruction holds memory address of operand.
- **Indirect**: Address field points to memory location containing effective address.
- **PC-Relative**: $EA = PC + \\text{Offset}$ (position-independent branching).
- **Indexed / Base-Register**: $EA = \\text{Base} + \\text{Offset}$ (arrays & relocation).

## RISC vs CISC
- **RISC**: Fixed-length instructions, load/store architecture, large register file, hardwired control, single-cycle CPI goal.
- **CISC**: Variable-length instructions, memory-to-memory ops, microprogrammed control.`,
    },
  ]);

  add('Computer Organization', 'ALU, Data Path & Control Unit', [
    {
      title: 'Instruction Cycle, Hardwired & Microprogrammed Control',
      type: 'notes',
      description: 'Fetch-Decode-Execute cycle, horizontal vs vertical microprogramming',
      content: `# ALU, Data Path & Control Unit

## Instruction Execution Cycle
1. **Fetch**: $MAR \\leftarrow PC$; $MBR \\leftarrow M[MAR]$; $IR \\leftarrow MBR$; $PC \\leftarrow PC + \\text{size}$
2. **Decode**: Control unit decodes opcode in $IR$
3. **Execute**: ALU operation / memory read-write / branch target update

## Control Unit Design
- **Hardwired**: Fast combinational logic/FSM; difficult to modify (used in RISC).
- **Microprogrammed**: Control signals stored in Control Memory; flexible:
  - **Horizontal**: 1 bit per control signal (wide word, fast, parallel).
  - **Vertical**: Encoded fields + decoders (narrow word, slower).`,
    },
  ]);

  add('Computer Organization', 'Instruction Pipelining', [
    {
      title: 'Pipeline Speedup, CPI & Hazards (RAW, WAR, WAW)',
      type: 'notes',
      description: 'Throughput, stage delay, structural/data/control hazards, operand forwarding',
      content: `# Instruction Pipelining

## 1. Speedup & Cycle Time
- Clock cycle time $t_p = \\max(\\text{stage delays}) + \\text{latch delay}$.
- $k$-stage pipeline executing $n$ instructions with $S$ stall cycles:
  $$\\text{Speedup} = \\frac{n \\cdot k \\cdot t_{\\text{non-pipe}}}{(k + n - 1 + S) \\cdot t_p}$$
  As $n \\to \\infty$ with no stalls and uniform stages, Speedup $\\to k$.

## 2. Pipeline Hazards
- **Structural**: Hardware resource conflict (solved by separate I-cache & D-cache).
- **Data Hazards**: RAW (true dependency), WAR (anti), WAW (output) — mitigated by **operand forwarding** and register renaming.
- **Control Hazards**: Branches — mitigated by delayed branching and branch prediction.`,
    },
  ]);

  add('Computer Organization', 'Memory Hierarchy & Cache', [
    {
      title: 'Cache Mapping, AMAT & Virtual Memory TLB',
      type: 'formula',
      description: 'Tag/Index/Offset bit formulas, write policies, and Average Memory Access Time',
      content: `# Cache Memory & Hierarchy Formulas

## 1. Address Split (for $P$-bit physical address, Block size $B = 2^b$)
- **Block Offset bits** = $b = \\log_2 B$
- **Direct Mapped** ($L$ lines): Index = $\\log_2 L$, Tag = $P - \\text{Index} - b$
- **k-Way Set Associative** ($S = L / k$ sets): Set Index = $\\log_2 S$, Tag = $P - \\text{Set Index} - b$
- **Fully Associative**: Index = $0$, Tag = $P - b$

## 2. Average Memory Access Time (AMAT)
$$\\text{AMAT} = H \\cdot t_{\\text{cache}} + (1 - H) \\cdot (t_{\\text{cache}} + t_{\\text{mem}})$$
(Simultaneous lookup: $H \\cdot t_{\\text{cache}} + (1 - H) \\cdot t_{\\text{mem}}$)

## 3. Write Policies
- **Write-Through**: Updates cache + main memory together.
- **Write-Back**: Updates cache only, sets **dirty bit**; writes to memory on eviction.`,
    },
  ]);

  add('Computer Organization', 'I/O Interface & DMA', [
    {
      title: 'Programmed I/O, Interrupts & DMA Transfer Modes',
      type: 'notes',
      description: 'Polling overhead, interrupt latency, burst vs cycle-stealing DMA',
      content: `# I/O Interface & DMA

1. **Programmed I/O**: CPU polls status register in a busy loop (wastes CPU cycles).
2. **Interrupt-Driven I/O**: Device raises IRQ when ready; CPU saves context and runs ISR.
3. **DMA (Direct Memory Access)**: DMA controller transfers blocks directly between I/O and RAM:
   - **Burst Mode**: DMA holds bus until entire block completes.
   - **Cycle Stealing**: DMA steals one memory cycle at a time while CPU runs between transfers.`,
    },
  ]);

  add('Computer Organization', 'Number Representation & Arithmetic', [
    {
      title: 'IEEE 754 Floating Point & Booth Multiplication',
      type: 'formula',
      description: 'Single/double precision bit layouts, bias, special values, and fast adders',
      content: `# Computer Arithmetic & IEEE 754

## IEEE 754 Standard
- **Single Precision (32-bit)**: $1$ Sign + $8$ Exponent (Bias $127$) + $23$ Mantissa
  $$\\text{Value} = (-1)^S \\times (1.M)_2 \\times 2^{E - 127}$$
- **Double Precision (64-bit)**: $1$ Sign + $11$ Exponent (Bias $1023$) + $52$ Mantissa
- Special cases: $E = 0, M = 0 \\implies \\pm 0$; $E = 255, M = 0 \\implies \\pm \\infty$; $E = 255, M \\neq 0 \\implies \\text{NaN}$.`,
    },
  ]);

  // ====== 6. OPERATING SYSTEMS ======
  add('Operating Systems', 'Process Management', [
    {
      title: 'Process States, PCB, Threads & fork() System Call',
      type: 'notes',
      description: '7-state process model, user vs kernel threads, and fork() process tree count',
      content: `# Process Management & Threads

## 1. Process States
New $\\to$ Ready $\\leftrightarrow$ Running $\\to$ Terminated (and Running $\\to$ Waiting/Blocked on I/O $\\to$ Ready).

## 2. \`fork()\` Formula
- \`fork()\` returns \`0\` to child, child's PID to parent.
- $n$ consecutive \`fork()\` calls create **$2^n - 1$ new child processes** ($2^n$ total processes).

## 3. Process vs Thread
- Processes have separate address spaces; **threads** share code, data, heap, and open files, while having private **registers and stack**.`,
    },
  ]);

  add('Operating Systems', 'Process Scheduling', [
    {
      title: 'CPU Scheduling Algorithms & Turnaround Formulas',
      type: 'formula',
      description: 'FCFS, SJF, SRTF, Priority, Round Robin, and Convoy effect',
      content: `# CPU Scheduling Algorithms

## Key Metrics
- **Turnaround Time (TAT)** = Completion Time $-$ Arrival Time
- **Waiting Time (WT)** = Turnaround Time $-$ Burst Time
- **Response Time** = First CPU allocation $-$ Arrival Time

## Algorithm Summary
- **FCFS**: Non-preemptive, simple, suffers from **Convoy Effect**.
- **SJF / SRTF**: Optimal for minimizing average waiting time; may cause **starvation** of long jobs.
- **Round Robin**: Preemptive with quantum $q$; fair, no starvation; max ready wait = $(n-1)q$.`,
    },
  ]);

  add('Operating Systems', 'Process Synchronization', [
    {
      title: 'Critical Section, Peterson Solution & Semaphores',
      type: 'notes',
      description: 'Mutual exclusion, progress, bounded waiting, binary/counting semaphores',
      content: `# Process Synchronization

## 1. Critical Section Requirements
1. **Mutual Exclusion**: At most one process inside CS.
2. **Progress**: Only processes outside CS decide who enters next; cannot be postponed indefinitely.
3. **Bounded Waiting**: Upper bound on wait time after requesting entry.

## 2. Semaphores
- \`wait(S)\` / \`P(S)\`: \`S--; if (S < 0) block();\`
- \`signal(S)\` / \`V(S)\`: \`S++; if (S <= 0) wakeup();\`
- **Peterson's Algorithm**: Software 2-process solution satisfying all 3 criteria using \`flag[2]\` and \`turn\`.`,
    },
  ]);

  add('Operating Systems', 'Deadlocks', [
    {
      title: 'Coffman Conditions, Banker\'s Algorithm & Resource Graphs',
      type: 'notes',
      description: 'Deadlock characterization, safe sequence check, and single vs multi-instance RAG',
      content: `# Deadlocks

## 1. Four Necessary Conditions
1. Mutual Exclusion  2. Hold and Wait  3. No Preemption  4. Circular Wait

## 2. Deadlock Avoidance: Banker's Algorithm
- $\\text{Need}[i] = \\text{Max}[i] - \\text{Allocation}[i]$
- Repeatedly find process $i$ with $\\text{Need}[i] \\le \\text{Work}$; if found, $\\text{Work} += \\text{Allocation}[i]$. If all processes finish, state is **safe**.

## 3. Resource Allocation Graph (RAG)
- Single instance per resource type: **Cycle $\\iff$ Deadlock**.
- Multiple instances: **Cycle is necessary, NOT sufficient** for deadlock.`,
    },
  ]);

  add('Operating Systems', 'Memory Management', [
    {
      title: 'Paging, Multi-Level Page Tables & Effective Access Time',
      type: 'formula',
      description: 'Page table size, TLB hit ratio, segmentation, and thrashing prevention',
      content: `# Memory Management & Paging

## 1. Paging Formulas
- Logical address = $(p, d)$ where $d = \\log_2(\\text{Page Size})$.
- Number of pages = $\\frac{\\text{Virtual Address Space}}{\\text{Page Size}}$.
- Page table size = $(\\text{Number of pages}) \\times (\\text{PTE size})$.

## 2. Effective Access Time (EAT) with TLB
Let TLB hit ratio = $h$, TLB lookup = $t$, Memory access = $m$:
$$\\text{EAT} = h(t + m) + (1 - h)(t + 2m)$$`,
    },
  ]);

  add('Operating Systems', 'Page Replacement', [
    {
      title: 'FIFO, Belady\'s Anomaly, LRU & Optimal Replacement',
      type: 'notes',
      description: 'Page fault trace comparisons and stack algorithm inclusion property',
      content: `# Page Replacement Algorithms

- **Optimal (OPT)**: Replaces page unused for longest future duration (theoretical lower bound on faults).
- **LRU**: Replaces least recently used page (no Belady's anomaly).
- **FIFO**: Replaces oldest loaded page; suffers from **Belady's Anomaly** (more frames can increase faults).
- **Thrashing**: System spends more time paging than executing; solved via **Working Set Model** or Page-Fault Frequency.`,
    },
  ]);

  add('Operating Systems', 'File Systems', [
    {
      title: 'File Allocation & UNIX Inode Capacity Calculation',
      type: 'notes',
      description: 'Contiguous, linked, indexed allocation and multi-level inode block pointers',
      content: `# File Systems & UNIX Inode

## Allocation Methods
- **Contiguous**: Fast sequential & random access; suffers from external fragmentation.
- **Linked (FAT)**: No external fragmentation; slow random access.
- **Indexed (Inode)**: Supports random access via index blocks.

## UNIX Inode Maximum File Size
With $D$ direct, $1$ single-indirect ($P$ pointers/block), $1$ double-indirect ($P^2$), $1$ triple-indirect ($P^3$) blocks of size $B$:
$$\\text{Max File Size} = (D + P + P^2 + P^3) \\times B$$
where $P = \\lfloor B / \\text{pointer size} \\rfloor$.`,
    },
  ]);

  add('Operating Systems', 'Disk Scheduling', [
    {
      title: 'Disk Scheduling Algorithms & Seek Time',
      type: 'notes',
      description: 'FCFS, SSTF, SCAN (Elevator), C-SCAN, LOOK, and C-LOOK head movement',
      content: `# Disk Scheduling Algorithms

- **FCFS**: Services requests in arrival order (fair, high seek time).
- **SSTF**: Nearest track next (low seek time, can starve distant tracks).
- **SCAN**: Sweeps end-to-end reversing direction at cylinder boundaries \`0\` and \`Max\`.
- **C-SCAN**: Sweeps one direction, jumps back to start without servicing on return.
- **LOOK / C-LOOK**: Like SCAN/C-SCAN, but reverses at the furthest request rather than disk boundary.`,
    },
  ]);

  // ====== 7. DATABASE MANAGEMENT SYSTEMS ======
  add('Database Management Systems', 'ER Model', [
    {
      title: 'Introduction to ER Model & Schema Reduction',
      type: 'notes',
      description: 'Entities, attributes, weak entities, cardinality ratios, and ER-to-Relational rules',
      content: `# Entity-Relationship (ER) Model

The ER model is a high-level conceptual model describing data as **entities**, **attributes**, and **relationships**.

## Key Concepts
- **Attributes**: Simple, Composite, Derived, Multi-valued (separate table), Key.
- **Weak Entity** (double rectangle): Depends on an identifying strong entity; partial key shown with dashed underline.
- **Participation**: Total (double line), Partial (single line).

## Minimum Tables in ER-to-Relational Mapping
- **1:1** or **1:N** with total participation on the N/1 side: Merge into 1 or 2 tables!
- **M:N** relationship: Always requires a **separate relationship table** (total 3 tables for binary M:N).`,
    },
  ]);

  add('Database Management Systems', 'Relational Model', [
    {
      title: 'Relational Algebra & Relational Calculus',
      type: 'notes',
      description: 'Selection, projection, join, division, TRC & DRC safety',
      content: `# Relational Algebra & Calculus

## Fundamental Operators
- **Selection ($\\sigma_p$)**: Filters rows (horizontal subset).
- **Projection ($\\pi_L$)**: Selects columns and eliminates duplicates in pure RA.
- **Union ($\\cup$), Set Difference ($-$), Cartesian Product ($\\times$)**, **Rename ($\\rho$)**.

## Derived Operators
- **Natural Join ($\\bowtie$)**: Equality on common attributes + duplicate attribute removal.
- **Division ($R \\div S$)**: "For all" queries (e.g., students enrolled in ALL courses). Expressed via $\\pi, \\times, -$.`,
    },
  ]);

  add('Database Management Systems', 'SQL', [
    {
      title: 'SQL Commands, Clauses & Aggregation Mastery',
      type: 'notes',
      description: 'DDL/DML/DCL, execution order, GROUP BY, HAVING, and NULL semantics',
      content: `# SQL Complete Reference

## Command Categories
- **DDL**: \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\` (auto-commit)
- **DML**: \`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\`
- **DCL / TCL**: \`GRANT\`, \`REVOKE\`, \`COMMIT\`, \`ROLLBACK\`

## Logical Execution Order
\`FROM\` $\\to$ \`WHERE\` $\\to$ \`GROUP BY\` $\\to$ \`HAVING\` $\\to$ \`SELECT\` $\\to$ \`DISTINCT\` $\\to$ \`ORDER BY\`

## NULL Gotchas
- \`COUNT(*)\` counts NULL rows; \`COUNT(col)\` ignores NULLs.
- \`AVG(col)\` ignores NULLs.
- Use \`IS NULL\` (never \`= NULL\`).`,
    },
  ]);

  add('Database Management Systems', 'Joins', [
    {
      title: 'SQL Joins & Cardinality Bounds',
      type: 'notes',
      description: 'Inner, Left/Right/Full Outer, Cross, Self joins and output tuple bounds',
      content: `# SQL Joins & Output Size Bounds

For relations $R$ ($m$ tuples) and $S$ ($n$ tuples):
- **Cross Join**: Always $m \\times n$ tuples.
- **Inner Join**: $0$ to $m \\times n$ (if join key is foreign key referencing candidate key of $S$: at most $m$).
- **Left Outer Join**: At least $m$ tuples.
- **Full Outer Join**: At least $\\max(m, n)$ tuples, at most $m \\times n$ (or $m + n$ when disjoint).`,
    },
  ]);

  add('Database Management Systems', 'Normalization', [
    {
      title: 'Functional Dependencies, 1NF to BCNF & Decomposition',
      type: 'notes',
      description: 'Attribute closure, candidate key discovery, 3NF vs BCNF, lossless & dependency preservation',
      content: `# Normalization & Decomposition

## Normal Forms Checklist (for non-trivial FD $X \\to Y$)
- **1NF**: Atomic attribute values.
- **2NF**: No partial dependency (non-prime attribute depending on proper subset of a candidate key).
- **3NF**: $X$ is a superkey **OR** $Y$ is a prime attribute.
- **BCNF**: $X$ **must** be a superkey.

## Decomposition Properties
- **Lossless Join** ($R_1 \\cap R_2 \\to R_1$ or $R_1 \\cap R_2 \\to R_2$).
- **3NF** always allows a lossless AND dependency-preserving decomposition.
- **BCNF** always allows a lossless decomposition, but may NOT preserve all dependencies.`,
    },
  ]);

  add('Database Management Systems', 'Transactions', [
    {
      title: 'ACID Properties & Conflict/View Serializability',
      type: 'notes',
      description: 'Precedence graph test, blind writes, cascadeless & strict schedules',
      content: `# Transactions & Serializability

## ACID
- **Atomicity**: All-or-nothing (Recovery Manager).
- **Consistency**: Preserves DB invariants.
- **Isolation**: Concurrent execution behaves like serial (Concurrency Control).
- **Durability**: Committed changes survive crashes (WAL / ARIES).

## Serializability
- **Conflict Serializability**: Check for cycles in the **Precedence (Serialization) Graph**. Acyclic $\\iff$ Conflict Serializable.
- Every Conflict Serializable schedule is View Serializable; a View Serializable schedule that is NOT Conflict Serializable always contains a **blind write**.`,
    },
  ]);

  add('Database Management Systems', 'Indexing', [
    {
      title: 'B-Trees, B+ Trees & File Organization Formulas',
      type: 'formula',
      description: 'Dense vs sparse index, B+ tree order calculation, block pointer math',
      content: `# Indexing: B-Trees & B+ Trees

## B+ Tree Order Calculation
Given block size $B$, search key size $K$, block pointer $P$, record pointer $R$:
- **Internal Node Order $p$**: $p \\cdot P + (p - 1) \\cdot K \\le B$ (max keys = $p - 1$, max pointers = $p$)
- **Leaf Node Order $p_{\\text{leaf}}$**: $p_{\\text{leaf}} \\cdot (K + R) + P \\le B$

## Key Differences
- **B+ Tree**: All data pointers in leaves; leaves linked sequentially; higher branching factor $\\implies$ shorter height.
- **Sparse Index**: One entry per data block (requires file sorted on search key).
- **Dense Index**: One entry per record.`,
    },
  ]);

  add('Database Management Systems', 'Concurrency Control', [
    {
      title: '2PL, Strict 2PL, Timestamp Ordering & Thomas Write Rule',
      type: 'notes',
      description: 'Growing/shrinking phases, cascading aborts, Wait-Die and Wound-Wait',
      content: `# Concurrency Control Protocols

- **Basic 2PL**: Growing phase (acquire locks) + Shrinking phase (release locks). Guarantees conflict serializability, NOT deadlock-free.
- **Strict 2PL**: Hold all exclusive (X) locks until commit/abort $\\implies$ ensures **strict** (cascadeless + recoverable) schedules.
- **Timestamp Ordering**: Non-blocking, deadlock-free, ensures conflict serializability by timestamp order.
- **Deadlock Prevention**: **Wait-Die** (older waits, younger dies — non-preemptive); **Wound-Wait** (older wounds younger — preemptive).`,
    },
  ]);

  add('Database Management Systems', 'Query Processing', [
    {
      title: 'Query Optimization, Algebraic Equivalences & Join Costs',
      type: 'notes',
      description: 'Selection pushdown, projection pushdown, nested-loop & sort-merge join cost',
      content: `# Query Processing & Optimization

## Heuristic Optimization Rules
1. Push **selections ($\\sigma$)** down as early as possible to reduce tuple count.
2. Push **projections ($\\pi$)** down to shrink tuple width.
3. Combine Cartesian product + selection into a **Join**.

## Join Algorithms (relations with $B_R, B_S$ blocks)
- **Block Nested-Loop Join**: $B_R + \\lceil \\frac{B_R}{M - 2} \\rceil B_S$ I/Os (put smaller relation in outer loop).
- **Hash Join**: $\\approx 3(B_R + B_S)$ I/Os (for equi-joins).`,
    },
  ]);

  // ====== 8. COMPUTER NETWORKS ======
  add('Computer Networks', 'Network Models', [
    {
      title: 'OSI 7-Layer Model & TCP/IP Encapsulation',
      type: 'notes',
      description: 'Layer responsibilities, PDUs, devices (Hub, Switch, Router), switching types',
      content: `# OSI & TCP/IP Network Models

| OSI Layer | PDU | Protocols / Devices |
|---|---|---|
| 7. Application | Data | HTTP, DNS, SMTP, FTP |
| 6. Presentation | Data | SSL/TLS, Compression, Encoding |
| 5. Session | Data | NetBIOS, RPC, Checkpointing |
| 4. Transport | Segment / Datagram | TCP, UDP (End-to-end) |
| 3. Network | Packet | IP, ICMP, ARP, **Routers** |
| 2. Data Link | Frame | Ethernet, PPP, **Switches/Bridges** |
| 1. Physical | Bits | Hubs, Repeaters, Cables |`,
    },
  ]);

  add('Computer Networks', 'Data Link Layer', [
    {
      title: 'Error Control, Sliding Window & CSMA/CD Formulas',
      type: 'formula',
      description: 'CRC, Stop-and-Wait, Go-Back-N, Selective Repeat efficiency & Ethernet backoff',
      content: `# Data Link Layer Formulas

## 1. Transmission & Propagation Delay
- $T_t = \\frac{\\text{Frame Size } L}{\\text{Bandwidth } B}$, $T_p = \\frac{\\text{Distance } d}{\\text{Speed } v}$, $a = \\frac{T_p}{T_t}$

## 2. Sliding Window Efficiency
- **Stop-and-Wait**: $\\eta = \\frac{1}{1 + 2a}$
- **Go-Back-N** (max window $2^k - 1$): $\\eta = \\frac{W}{1 + 2a}$ (capped at 1)
- **Selective Repeat** (max window $2^{k-1}$): Same efficiency formula, half the sequence space!

## 3. CSMA/CD
Minimum frame transmission time: $T_t \\ge 2 T_p \\implies L_{\\min} = 2 \\cdot T_p \\cdot B$.`,
    },
  ]);

  add('Computer Networks', 'Network Layer', [
    {
      title: 'IPv4 Addressing, CIDR Subnetting & Routing Protocols',
      type: 'notes',
      description: 'Classful vs CIDR, supernetting, NAT, Distance Vector vs Link State routing',
      content: `# Network Layer: IPv4, CIDR & Routing

## CIDR Subnetting
- \`/n\` mask: $n$ network bits, $32 - n$ host bits.
- Usable hosts = $2^{32 - n} - 2$.
- **Longest Prefix Match** is used by routers to forward packets.

## Routing Protocols
- **Distance Vector (RIP — Bellman-Ford)**: Shares full table with neighbors; suffers from **count-to-infinity**.
- **Link State (OSPF — Dijkstra)**: Floods LSPs to all routers; fast convergence, no loops.`,
    },
  ]);

  add('Computer Networks', 'Transport Layer', [
    {
      title: 'TCP Handshake, Flow Control & Congestion Control',
      type: 'notes',
      description: '3-way handshake, 4-way teardown, sliding window, slow start, AIMD, wraparound',
      content: `# Transport Layer: TCP & UDP

## 1. TCP Connection Management
- **Setup (3-Way Handshake)**: \`SYN\` $\\to$ \`SYN-ACK\` $\\to$ \`ACK\`
- **Teardown**: \`FIN\` $\\to$ \`ACK\` $\\to$ \`FIN\` $\\to$ \`ACK\` (2MSL \`TIME_WAIT\`)

## 2. Congestion Control
- **Effective Window** = $\\min(\\text{rwnd}, \\text{cwnd})$
- **Slow Start**: \`cwnd\` doubles every RTT (exponential) until \`ssthresh\`.
- **Congestion Avoidance**: \`cwnd\` increases by $+1$ MSS per RTT (AIMD).
- **Timeout**: \`ssthresh = cwnd / 2\`, \`cwnd = 1\` MSS.
- **3 Duplicate ACKs (Fast Retransmit)**: \`ssthresh = cwnd / 2\`, \`cwnd = ssthresh\`.`,
    },
  ]);

  add('Computer Networks', 'Application Layer', [
    {
      title: 'DNS, HTTP, SMTP, FTP & DHCP Quick Reference',
      type: 'notes',
      description: 'Port numbers, persistent vs non-persistent HTTP, iterative vs recursive DNS',
      content: `# Application Layer Protocols

| Protocol | Transport & Port | Purpose |
|---|---|---|
| DNS | UDP/TCP 53 | Domain name to IP resolution |
| HTTP / HTTPS | TCP 80 / 443 | Web transfer (stateless; persistent in HTTP/1.1+) |
| FTP | TCP 20 (data), 21 (ctrl) | File transfer |
| SMTP | TCP 25 | Sending email (push) |
| POP3 / IMAP | TCP 110 / 143 | Retrieving email (pull) |
| DHCP | UDP 67, 68 | Dynamic IP allocation (DORA) |`,
    },
  ]);

  add('Computer Networks', 'Network Security', [
    {
      title: 'RSA, Diffie-Hellman & Digital Signatures',
      type: 'formula',
      description: 'Public-key cryptography equations, hash properties, and authentication',
      content: `# Network Security Essentials

## RSA Algorithm
1. Pick primes $p, q$; $n = pq$, $\\phi(n) = (p-1)(q-1)$.
2. Pick $e$ with $\\gcd(e, \\phi(n)) = 1$; find $d \\equiv e^{-1} \\pmod{\\phi(n)}$.
3. **Encrypt**: $C = M^e \\bmod n$; **Decrypt**: $M = C^d \\bmod n$.

## Digital Signatures
- Sign using sender's **private key** (provides Authentication, Integrity, Non-repudiation).
- Verify using sender's **public key**.`,
    },
  ]);

  // ====== 9. THEORY OF COMPUTATION ======
  add('Theory of Computation', 'Finite Automata & Regular Languages', [
    {
      title: 'DFA, NFA, Regular Expressions & Pumping Lemma',
      type: 'notes',
      description: 'Subset construction, Myhill-Nerode theorem, DFA minimization, non-regular proofs',
      content: `# Finite Automata & Regular Languages

## Key Results
- **DFA $\\equiv$ NFA $\\equiv$ $\\epsilon$-NFA $\\equiv$ Regular Expressions** (all recognize Regular Languages).
- An NFA of $n$ states can require up to $2^n$ states in an equivalent DFA.
- **Myhill-Nerode Theorem**: Minimum states in a DFA equals the number of equivalence classes of $\\equiv_L$.
- **Pumping Lemma**: Necessary condition for regularity (used to prove languages like $\\{a^n b^n\\}$ or $\\{a^{p} \\mid p \\text{ prime}\\}$ are NOT regular).`,
    },
  ]);

  add('Theory of Computation', 'Context-Free Grammars & PDA', [
    {
      title: 'CFG, Chomsky Normal Form, CYK & Pushdown Automata',
      type: 'notes',
      description: 'DPDA vs NPDA power, ambiguity, CNF conversion, and O(n^3) CYK membership',
      content: `# Context-Free Grammars & Pushdown Automata

- **CFG & NPDA**: Recognize all Context-Free Languages (CFLs).
- **DPDA (Deterministic CFLs)**: Strictly weaker than NPDA! Every DCFL is unambiguous, and DCFLs are closed under **complement** (unlike general CFLs).
- **Chomsky Normal Form (CNF)**: Productions of form $A \\to BC$ or $A \\to a$.
- **CYK Algorithm**: Tests CFG membership of string of length $n$ in **$O(n^3)$** time using DP.`,
    },
  ]);

  add('Theory of Computation', 'Turing Machines', [
    {
      title: 'Turing Machines, Variants & Church-Turing Thesis',
      type: 'notes',
      description: 'Single-tape, multi-tape, NTM equivalence, and universal Turing machine',
      content: `# Turing Machines

- **Turing Machine**: Infinite tape + finite control; can read, write, move Left/Right.
- **Equivalence of Variants**: Multi-tape TM, non-deterministic TM, and multi-head TM all recognize the exact same class of languages (**Recursively Enumerable**).
- **Halting vs Accepting**:
  - **Recursive (Decidable)**: TM halts on ALL inputs (accept or reject).
  - **Recursively Enumerable (RE)**: TM halts & accepts strings in $L$; may loop forever on strings not in $L$.`,
    },
  ]);

  add('Theory of Computation', 'Decidability & Undecidability', [
    {
      title: 'Decidability Table & Rice\'s Theorem',
      type: 'key_points',
      description: 'Decidable vs undecidable problems across DFA, CFG, and TM + Rice theorem',
      content: `# Decidability & Undecidability Cheat Sheet

| Problem | Regular (DFA) | CFL (CFG) | TM (RE) |
|---|---|---|---|
| Membership ($w \\in L$) | Decidable | Decidable ($O(n^3)$) | **Undecidable** |
| Emptiness ($L = \\emptyset$) | Decidable | Decidable | **Undecidable** |
| Finiteness ($|L| < \\infty$) | Decidable | Decidable | **Undecidable** |
| Equivalence ($L_1 = L_2$) | Decidable | **Undecidable** | **Undecidable** |
| Universality ($L = \\Sigma^*$) | Decidable | **Undecidable** | **Undecidable** |

- **Rice's Theorem**: Every non-trivial *semantic* property of the language recognized by a Turing Machine is **undecidable**.`,
    },
  ]);

  add('Theory of Computation', 'Closure Properties & Complexity', [
    {
      title: 'Chomsky Closure Properties & P / NP Complexity',
      type: 'key_points',
      description: 'Closure under union, intersection, complement, Kleene star, and NP-Completeness',
      content: `# Closure Properties & Complexity Classes

## Closure Summary
- **Regular**: Closed under $\\cup, \\cap, \\text{complement}, \\cdot, *, \\text{reversal}, \\text{homomorphism}$.
- **CFL**: Closed under $\\cup, \\cdot, *, \\text{reversal}$; **NOT** closed under $\\cap$ or complement (closed under $\\text{CFL} \\cap \\text{Regular}$).
- **Recursive**: Closed under $\\cup, \\cap, \\text{complement}, \\cdot, *$.
- **RE**: Closed under $\\cup, \\cap, \\cdot, *$; **NOT** closed under complement ($L \\in \\text{RE} \\land \\bar{L} \\in \\text{RE} \\iff L \\in \\text{Recursive}$).`,
    },
  ]);

  // ====== 10. COMPILER DESIGN ======
  add('Compiler Design', 'Lexical Analysis', [
    {
      title: 'Compiler Phases & Lexical Analyzer (Tokens & DFA)',
      type: 'notes',
      description: 'Front-end vs back-end phases, token matching rules (longest match), and LEX',
      content: `# Lexical Analysis & Compiler Phases

## Six Phases of a Compiler
1. Lexical Analysis (Tokens)  2. Syntax Analysis (Parse Tree / AST)  3. Semantic Analysis (Type Checking)
4. Intermediate Code Generation (TAC)  5. Code Optimization  6. Target Code Generation

## Lexical Matching Rules
- **Longest Match (Maximal Munch)**: Always match the longest prefix forming a valid token.
- **Rule Priority**: If two patterns match the same longest lexeme, pick the one listed earlier (e.g., keyword \`if\` before identifier).`,
    },
  ]);

  add('Compiler Design', 'Top-Down Parsing (LL)', [
    {
      title: 'Left Recursion, FIRST & FOLLOW Sets, and LL(1)',
      type: 'notes',
      description: 'Eliminating left recursion, computing FIRST/FOLLOW, and LL(1) table conflicts',
      content: `# Top-Down Parsing & LL(1)

## Eliminating Immediate Left Recursion
$A \\to A\\alpha \\mid \\beta$ becomes:
- $A \\to \\beta A'$
- $A' \\to \\alpha A' \\mid \\epsilon$

## LL(1) Conditions
For $A \\to \\alpha \\mid \\beta$:
1. $\\text{FIRST}(\\alpha) \\cap \\text{FIRST}(\\beta) = \\emptyset$
2. If $\\alpha \\Rightarrow^* \\epsilon$, then $\\text{FIRST}(\\beta) \\cap \\text{FOLLOW}(A) = \\emptyset$
- An LL(1) grammar is **never** ambiguous and **never** left-recursive.`,
    },
  ]);

  add('Compiler Design', 'Bottom-Up Parsing (LR)', [
    {
      title: 'SLR(1), LALR(1), CLR(1) & Shift-Reduce Conflicts',
      type: 'notes',
      description: 'LR item sets, reduce-reduce vs shift-reduce conflicts, and parser power hierarchy',
      content: `# Bottom-Up (LR) Parsing

## Power Hierarchy
$$\\text{LL}(1) \\subset \\text{LR}(1), \\quad \\text{LR}(0) \\subset \\text{SLR}(1) \\subset \\text{LALR}(1) \\subset \\text{CLR}(1)$$

## Key Facts
- **SLR(1)**: Uses $\\text{LR}(0)$ items and puts reductions only in $\\text{FOLLOW}(A)$.
- **CLR(1)**: Uses $\\text{LR}(1)$ items with exact lookahead; largest state table.
- **LALR(1)**: Merges CLR(1) states with identical cores; same number of states as SLR(1). Merging can introduce **Reduce-Reduce** conflicts, never new Shift-Reduce conflicts.`,
    },
  ]);

  add('Compiler Design', 'Syntax Directed Translation', [
    {
      title: 'S-Attributed vs L-Attributed Definitions',
      type: 'notes',
      description: 'Synthesized & inherited attributes, dependency graphs, and evaluation orders',
      content: `# Syntax Directed Translation (SDT)

- **Synthesized Attribute**: Value at node depends only on children's attributes (and self).
- **Inherited Attribute**: Value at node depends on parent and/or siblings.
- **S-Attributed**: Uses ONLY synthesized attributes $\\implies$ evaluated easily bottom-up (LR).
- **L-Attributed**: Each inherited attribute depends only on parent or **left** siblings $\\implies$ evaluated in a single DFS left-to-right pass (every S-attributed is L-attributed).`,
    },
  ]);

  add('Compiler Design', 'Intermediate Code & Optimization', [
    {
      title: 'Three-Address Code, Basic Blocks, DAG & Liveness',
      type: 'notes',
      description: 'Leaders, control flow graphs, SSA, common subexpression elimination, register allocation',
      content: `# Intermediate Code & Optimization

## 1. Basic Blocks & Leaders
A **leader** is: (1) first instruction, (2) target of any jump, or (3) instruction immediately after a jump.

## 2. DAG & SSA
- **DAG** detects common subexpressions and dead code inside a basic block.
- **SSA (Static Single Assignment)**: Every variable assigned once; uses $\\phi$-functions at join points.

## 3. Data-Flow & Register Allocation
- **Live Variable Analysis** (backward data-flow): Minimum registers needed via **graph coloring** of the interference graph.`,
    },
  ]);

  // ====== 11. DIGITAL LOGIC ======
  add('Digital Logic', 'Boolean Algebra & Logic Gates', [
    {
      title: 'Boolean Laws, Universal Gates & Canonical Forms',
      type: 'notes',
      description: 'De Morgan, consensus theorem, NAND/NOR realization counts, minterms/maxterms',
      content: `# Boolean Algebra & Logic Gates

## Key Theorems
- **De Morgan's**: $(A+B)' = A'B'$, $(AB)' = A' + B'$
- **Consensus Theorem**: $AB + A'C + BC = AB + A'C$
- **Self-Dual Functions**: $n$ variables have $2^{2^{n-1}}$ self-dual Boolean functions (total functions = $2^{2^n}$).

## Minimum NAND / NOR Gate Counts
- NOT: 1 NAND / 1 NOR
- AND: 2 NAND / 3 NOR
- OR: 3 NAND / 2 NOR
- XOR: **4 NAND** / **5 NOR**`,
    },
  ]);

  add('Digital Logic', 'K-Map Minimization', [
    {
      title: 'Karnaugh Maps, Prime Implicants & Don\'t Cares',
      type: 'notes',
      description: 'SOP/POS minimization, essential prime implicants, and Gray code ordering',
      content: `# K-Map Minimization

- Cells follow **Gray code** order (\`00, 01, 11, 10\`) so adjacent cells differ by 1 bit.
- Group sizes must be powers of $2$ ($1, 2, 4, 8, 16$).
- **Prime Implicant (PI)**: Largest possible valid grouping.
- **Essential Prime Implicant (EPI)**: A PI that covers at least one minterm NOT covered by any other PI (must appear in every minimal SOP).`,
    },
  ]);

  add('Digital Logic', 'Combinational Circuits', [
    {
      title: 'Multiplexers, Decoders & Carry-Lookahead Adders',
      type: 'notes',
      description: 'Implementing Boolean functions with MUX, full adder equations, CLA speed',
      content: `# Combinational Circuits

## Multiplexers (MUX)
- An $n\\times 1$ MUX needs $\\log_2 n$ select lines and can implement **any** Boolean function of $\\log_2 n + 1$ variables (with 1 variable + constants on data inputs).
- Building a $2^k \\times 1$ MUX from $2 \\times 1$ MUXes requires **$2^k - 1$** units.

## Adders
- **Half Adder**: $S = A \\oplus B$, $C = AB$
- **Full Adder**: $S = A \\oplus B \\oplus C_{in}$, $C_{out} = AB + C_{in}(A \\oplus B)$
- **Carry-Lookahead Adder**: Uses Propagate ($P_i = A_i \\oplus B_i$) and Generate ($G_i = A_i B_i$) for $O(1)$ gate-level carry depth.`,
    },
  ]);

  add('Digital Logic', 'Sequential Circuits & Flip-Flops', [
    {
      title: 'Flip-Flop Characteristic & Excitation Tables + Counters',
      type: 'formula',
      description: 'SR, JK, D, T equations, race-around condition, ripple vs synchronous counters',
      content: `# Sequential Circuits & Flip-Flops

## Characteristic Equations
- **SR**: $Q_{next} = S + R'Q$ ($SR = 0$ constraint)
- **JK**: $Q_{next} = JQ' + K'Q$ ($J=K=1$ toggles; master-slave prevents race-around)
- **D**: $Q_{next} = D$
- **T**: $Q_{next} = T \\oplus Q$

## Counters
- $n$ flip-flops give up to **$2^n$** states (Mod-$N$ counter needs $\\lceil \\log_2 N \\rceil$ flip-flops).
- **Ring Counter** ($n$ FFs): Mod-$n$; **Johnson Counter** ($n$ FFs): Mod-$2n$.`,
    },
  ]);

  add('Digital Logic', 'Number Systems & Codes', [
    {
      title: '2\'s Complement, Overflow Detection & Gray/BCD Codes',
      type: 'notes',
      description: 'Signed range, arithmetic overflow rule, binary-to-Gray conversion',
      content: `# Number Systems & Codes

## $n$-bit Signed Ranges
- **Sign-Magnitude / 1's Complement**: $-(2^{n-1} - 1)$ to $+(2^{n-1} - 1)$ (two zeros)
- **2's Complement**: $-2^{n-1}$ to $+(2^{n-1} - 1)$ (unique zero)
- **Overflow Rule (2's Complement)**: Occurs iff Carry-in to MSB $\\neq$ Carry-out of MSB (or adding two same-sign numbers gives opposite sign).

## Binary $\\leftrightarrow$ Gray Code
- Binary $b_n \\dots b_0$ to Gray: $g_n = b_n$, $g_i = b_{i+1} \\oplus b_i$.`,
    },
  ]);

  // ====== 12. GENERAL APTITUDE ======
  add('General Aptitude', 'Percentages, Ratios & Profit', [
    {
      title: 'Percentages, Profit/Loss & Compound Interest Tricks',
      type: 'formula',
      description: 'Successive percentage change, markup/discount, and CI/SI shortcuts',
      content: `# Percentages, Ratios & Profit/Loss

## Key Shortcuts
- **Successive % changes $a\\%$ and $b\\%$**: $\\text{Net } \\% = a + b + \\frac{ab}{100}$
- **Profit %**: $\\frac{\\text{SP} - \\text{CP}}{\\text{CP}} \\times 100$
- **Compound Interest**: $A = P\\left(1 + \\frac{R}{100}\\right)^T$`,
    },
  ]);

  add('General Aptitude', 'Time, Speed, Distance & Work', [
    {
      title: 'Relative Speed, Average Speed & Work-Rate Formulas',
      type: 'formula',
      description: 'Harmonic mean average speed, upstream/downstream, and combined work efficiency',
      content: `# Time, Speed, Distance & Work

- **Average Speed** for equal distances at speeds $u, v$: $\\frac{2uv}{u + v}$
- **Relative Speed**: Same direction $|u - v|$; Opposite direction $u + v$.
- **Unit Conversion**: $1 \\text{ m/s} = \\frac{18}{5} \\text{ km/h}$.
- **Work**: If $A$ takes $x$ days and $B$ takes $y$ days, together they take $\\frac{xy}{x + y}$ days.`,
    },
  ]);

  add('General Aptitude', 'Counting & Probability', [
    {
      title: 'Permutations, Combinations & Aptitude Probability',
      type: 'notes',
      description: 'Circular permutations, identical objects, conditional events',
      content: `# Counting & Probability

- $nPr = \\frac{n!}{(n-r)!}$, $nCr = \\frac{n!}{r!(n-r)!}$
- **Circular Permutations**: $(n - 1)!$ (or $(n-1)!/2$ for necklaces/garlands).
- **Repeated letters**: $\\frac{n!}{p!q!\\dots}$`,
    },
  ]);

  add('General Aptitude', 'Data Interpretation & Series', [
    {
      title: 'Number Series Patterns & Data Interpretation Strategy',
      type: 'notes',
      description: 'Difference/ratio/square/prime patterns and fast percentage approximations',
      content: `# Data Interpretation & Series

## Common Number Series Patterns
1. Arithmetic / Geometric / Second-order differences
2. $n^2 \\pm k$, $n^3 \\pm k$, $n(n+1)$
3. Alternating dual series & Fibonacci-like sums
4. Prime number offsets

## DI Approximation Tip
Convert fractions quickly: $1/6 \\approx 16.67\\%$, $1/7 \\approx 14.28\\%$, $1/8 = 12.5\\%$, $1/9 \\approx 11.11\\%$.`,
    },
  ]);

  add('General Aptitude', 'Verbal Ability & Reasoning', [
    {
      title: 'Grammar, Syllogisms & Critical Reasoning Guide',
      type: 'notes',
      description: 'Subject-verb agreement, modifiers, Venn diagram syllogisms, inference rules',
      content: `# Verbal Ability & Logical Reasoning

## Key Grammar Rules
- **Subject-Verb Agreement**: Match verb to the true subject, not intervening prepositional phrases ("Neither of the students *is*...").
- **Subjunctive / Conditionals**: "If I *were*...", "I wish he *were*..."
- **Syllogisms**: Draw minimal overlapping Venn diagrams; only conclusions true in **all** valid diagrams follow.`,
    },
  ]);

  return materials;
};

module.exports = buildMaterials;
