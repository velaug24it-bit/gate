const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Question = require('../models/Question');

const TOPIC_KNOWLEDGE = [
  {
    keywords: ['sql', 'join', 'inner join', 'outer join', 'left join'],
    reply: `**SQL Joins Explained Simply**

A SQL \`JOIN\` combines rows from two or more tables based on a related column:

1. **INNER JOIN**: Returns only matching rows present in *both* tables.
2. **LEFT (OUTER) JOIN**: Returns all rows from the left table, plus matched rows from the right (or \`NULL\` if no match).
3. **RIGHT (OUTER) JOIN**: Returns all rows from the right table, plus matched rows from the left.
4. **FULL OUTER JOIN**: Returns all rows from both tables with \`NULL\` where there is no match.
5. **NATURAL JOIN**: Automatically joins on columns with the same name and compatible data types.

\`\`\`sql
SELECT s.name, c.title
FROM Students s
INNER JOIN Enrollments e ON s.id = e.student_id
INNER JOIN Courses c ON e.course_id = c.id;
\`\`\`

**GATE Tip**: Always watch out for duplicate join-key values and \`NULL\` values — \`NULL = NULL\` evaluates to UNKNOWN (not true) in SQL join predicates!`,
  },
  {
    keywords: ['b-tree', 'b+ tree', 'b tree', 'b+tree', 'indexing'],
    reply: `**B-Tree vs B+ Tree (GATE High-Yield Comparison)**

| Feature | B-Tree | B+ Tree |
|---|---|---|
| **Data pointers** | Stored in both internal & leaf nodes | Stored **only in leaf nodes** |
| **Internal nodes** | Hold keys + record pointers | Hold keys + child pointers only (higher fan-out) |
| **Leaf linking** | No sequential links | Leaf nodes form a **linked list** |
| **Range queries** | Slower (requires tree traversal) | Very fast (sequential scan on leaves) |
| **Search time** | May terminate early at internal node | Always $O(\log_m n)$ to leaf |

**Order $p$ Formulae (B+ Tree)**:
- Internal node max keys = $p - 1$, max block pointers = $p$
- Leaf node stores data pointers + 1 sibling block pointer
- Higher branching factor in B+ Trees reduces tree height and disk I/O!`,
  },
  {
    keywords: ['cidr', 'subnet', 'subnetting', 'ip address', 'mask'],
    reply: `**CIDR & Subnetting Quick Formula Guide**

Given an IPv4 CIDR block \`/n\` (e.g., \`192.168.1.0/26\`):
1. **Network bits** = $n$, **Host bits** = $h = 32 - n$
2. **Total addresses per subnet** = $2^h$
3. **Usable host addresses** = $2^h - 2$ (subtracting network ID & broadcast address)
4. **Number of subnets** (when borrowing $s$ bits from host part) = $2^s$

**Example (\`/26\` on a \`/24\` network)**:
- Borrowed bits $s = 26 - 24 = 2 \\Rightarrow 2^2 = 4$ subnets
- Host bits $h = 32 - 26 = 6 \\Rightarrow 2^6 - 2 = 62$ usable hosts per subnet
- Block size = $256 - 192 = 64$ (\`.0\`, \`.64\`, \`.128\`, \`.192\`)`,
  },
  {
    keywords: ['belady', 'anomaly', 'fifo', 'page replacement', 'lru'],
    reply: `**Belady's Anomaly in Page Replacement**

**Definition**: Normally, allocating *more* page frames reduces page faults. **Belady's Anomaly** occurs when increasing the number of page frames actually **increases** the number of page faults.

- **Which algorithms suffer?** **FIFO** (and Random) can suffer from Belady's anomaly.
- **Which algorithms do NOT suffer?** **Stack algorithms** like **LRU** and **Optimal (OPT)** satisfy the inclusion property and never exhibit Belady's anomaly.

**Classic GATE Example**: Reference string \`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5\`
- With **3 frames (FIFO)** → **9** page faults
- With **4 frames (FIFO)** → **10** page faults!`,
  },
  {
    keywords: ['dijkstra', 'shortest path', 'bellman', 'graph'],
    reply: `**Dijkstra's Shortest Path Algorithm**

- **Purpose**: Single-source shortest path on weighted graphs with **non-negative** edge weights ($w(u,v) \\ge 0$).
- **Why negative edges fail**: Dijkstra greedily finalizes the closest unvisited vertex assuming future paths cannot reduce its distance — negative edges break this invariant (use **Bellman-Ford** instead).
- **Time Complexity**:
  - Binary Heap + Adjacency List: $O((V + E) \\log V)$
  - Fibonacci Heap: $O(E + V \\log V)$
  - Adjacency Matrix: $O(V^2)$`,
  },
  {
    keywords: ['normal', 'bcnf', '3nf', '2nf', 'normalization', 'functional dependency'],
    reply: `**Database Normalization Cheat Sheet**

1. **1NF**: Atomic attribute values (no repeating groups / multi-valued attributes).
2. **2NF**: In 1NF + **No partial dependency** (non-prime attribute depends on a proper subset of any candidate key).
3. **3NF**: In 2NF + For every non-trivial FD $X \\to Y$, either $X$ is a **superkey** OR $Y$ is a **prime attribute**. (Always dependency-preserving & lossless!)
4. **BCNF**: For every non-trivial FD $X \\to Y$, $X$ must be a **superkey**. (Always lossless, may NOT preserve dependencies.)`,
  },
  {
    keywords: ['deadlock', 'banker', 'semaphore', 'synchronization'],
    reply: `**Deadlocks & Synchronization Summary**

**4 Coffman Conditions (all 4 must hold simultaneously for deadlock)**:
1. **Mutual Exclusion**
2. **Hold and Wait**
3. **No Preemption**
4. **Circular Wait**

**Handling Strategies**:
- **Prevention**: Break at least one of the 4 conditions (e.g., impose resource ordering to break Circular Wait).
- **Avoidance**: **Banker's Algorithm** checks for a safe sequence before allocating resources.
- **Detection & Recovery**: Wait-for graph (single instance) or safety matrix (multiple instances).`,
  },
  {
    keywords: ['turing', 'undecidable', 'decidable', 'pumping lemma', 'toc', 'automata', 'regular', 'cfl'],
    reply: `**Theory of Computation — Chomsky Hierarchy & Decidability**

- **Regular Languages (DFA / NFA / Regex)**: Closed under union, intersection, complement, concatenation, Kleene star. Emptiness, finiteness, membership, and equivalence are **decidable**.
- **Context-Free Languages (PDA / CFG)**: Closed under union, concatenation, Kleene star; **NOT** closed under intersection or complement. Emptiness & membership (CYK: $O(n^3)$) are decidable; equivalence & ambiguity are **undecidable**.
- **Recursive (Decidable)**: Turing Machine halts on all inputs.
- **Recursively Enumerable (RE)**: Halting problem ($HALT_{TM}$) is RE-complete (semi-decidable, not recursive).`,
  },
  {
    keywords: ['pipeline', 'hazard', 'cache', 'coa', 'computer organization'],
    reply: `**Pipelining & Cache Memory Essentials**

**Pipelining**:
- Ideal Speedup = $k$ (number of stages), Actual Speedup = $\\frac{k}{1 + \\text{Stall cycles per instruction}}$.
- **Hazards**: Structural (hardware conflict), Data (RAW, WAR, WAW — solved via forwarding/stalling), Control (branch penalty — reduced via branch prediction).

**Cache Mapping**:
- **Direct Mapped**: Block $j \\bmod (\\text{Cache Lines})$ — fastest hit, high conflict miss.
- **Fully Associative**: Any block in any line — lowest conflict miss, expensive tag comparators.
- **k-way Set Associative**: Number of sets $S = \\frac{\\text{Cache Lines}}{k}$; Index bits = $\\log_2 S$, Offset bits = $\\log_2(\\text{Block Size})$.`,
  },
  {
    keywords: ['compiler', 'll(1)', 'lr(1)', 'lalr', 'parsing', 'first', 'follow'],
    reply: `**Compiler Design — Parsing Hierarchy**

Power order (weakest to strongest):
\`LL(1) < SLR(1) < LALR(1) < LR(1)\`

- **Top-Down (LL(1))**: Leftmost derivation. Grammar must be free of left recursion and left-factored.
- **Bottom-Up (LR)**: Rightmost derivation in reverse. Handles left recursion naturally.
- **FIRST & FOLLOW**: Used to build LL(1) and SLR(1) parsing tables.
- **Syntax-Directed Translation (SDT)**: S-attributed (synthesized only, bottom-up) vs L-attributed (synthesized + limited inherited).`,
  },
  {
    keywords: ['k-map', 'boolean', 'flip flop', 'digital logic', 'mux', 'gate'],
    reply: `**Digital Logic Quick Reference**

- **Universal Gates**: NAND and NOR can implement any Boolean function.
- **K-Map Minimization**: Group adjacent $1$s in powers of $2$ ($1, 2, 4, 8, \\dots$) to find minimal SOP (Prime Implicants & Essential Prime Implicants).
- **Flip-Flop Characteristic Equations**:
  - **SR**: $Q_{next} = S + R'Q$ (invalid when $S=R=1$)
  - **JK**: $Q_{next} = JQ' + K'Q$ ($J=K=1$ toggles)
  - **D**: $Q_{next} = D$
  - **T**: $Q_{next} = T \\oplus Q$`,
  },
  {
    keywords: ['eigen', 'matrix', 'probability', 'bayes', 'calculus', 'math', 'discrete', 'graph theory'],
    reply: `**Engineering & Discrete Mathematics Key Identities**

- **Linear Algebra**: Sum of eigenvalues = $\\text{Trace}(A)$; Product of eigenvalues = $\\det(A)$. Rank + Nullity = $n$.
- **Probability**: Bayes' Theorem: $P(A|B) = \\frac{P(B|A)P(A)}{P(B)}$. For independent events, $P(A \\cap B) = P(A)P(B)$.
- **Graph Theory**: Handshaking lemma $\\sum \\deg(v) = 2|E|$. Planar graph Euler formula: $V - E + F = 2$. Chromatic number of bipartite graph (with $\\ge 1$ edge) = $2$.
- **Combinatorics**: Pigeonhole principle, Inclusion-Exclusion, and generating functions.`,
  },
];

// @desc    Chat with AI assistant
router.post('/chat', auth, async (req, res, next) => {
  try {
    const { message } = req.body;
    const { aiProvider, aiApiKey } = require('../config/env');

    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    // Optional live Gemini / OpenAI integration when configured
    if (aiProvider === 'gemini' && aiApiKey && !aiApiKey.includes('your_ai_api_key')) {
      try {
        const apiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(aiApiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: `You are GATEPrep AI, a concise expert GATE Computer Science (CSE) tutor. Answer clearly using Markdown headings, bullet points, and examples.\n\nStudent question: ${message}`,
                }],
              }],
            }),
          }
        );
        const json = await apiRes.json();
        const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return res.json({ success: true, data: { response: text, isAI: true, provider: 'gemini' } });
        }
      } catch (err) {
        console.error('Gemini API fallback to built-in tutor:', err.message);
      }
    }

    const lower = message.toLowerCase();

    // If student asks for practice questions, pull real ones from DB
    if (lower.includes('practice question') || lower.includes('give me') && lower.includes('question')) {
      const matched = await Question.find({
        isActive: true,
        $or: [
          { questionText: { $regex: lower.split(' ').filter(w => w.length > 4).slice(-1)[0] || 'algorithm', $options: 'i' } },
          { tags: { $in: lower.split(/\s+/).map(w => new RegExp(w, 'i')) } },
        ],
      })
        .populate('subject', 'name')
        .limit(3);

      const sample = matched.length > 0
        ? matched
        : await Question.find({ isActive: true }).populate('subject', 'name').limit(3);

      if (sample.length > 0) {
        const formatted = sample.map((q, idx) => {
          const opts = (q.options || []).map(o => `  - **${o.id}**: ${o.text}`).join('\n');
          return `**Q${idx + 1} (${q.subject?.name || 'GATE CSE'} · ${q.difficulty.toUpperCase()})**: ${q.questionText}\n${opts}\n  > *Answer*: **${Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer}** — ${q.explanation}`;
        }).join('\n\n');

        return res.json({
          success: true,
          data: {
            response: `Here are **${sample.length} GATE-style practice questions** from your question bank:\n\n${formatted}\n\nYou can also head to **Practice** or **Mock Tests** to attempt these interactively!`,
            isAI: false,
            provider: 'built-in-tutor',
          },
        });
      }
    }

    // Match topic knowledge base
    const hit = TOPIC_KNOWLEDGE.find(entry => entry.keywords.some(k => lower.includes(k)));
    if (hit) {
      return res.json({
        success: true,
        data: { response: hit.reply, isAI: false, provider: 'built-in-tutor' },
      });
    }

    // Smart general GATE CSE study guidance
    return res.json({
      success: true,
      data: {
        response: `Here is a structured GATE CSE breakdown for **"${message}"**:\n\n### 1. Core Concept\nFocus on formal definitions, edge cases, and time/space or mathematical invariants tested in GATE.\n\n### 2. Recommended Study Flow in GATEPrep\n- **Read Notes**: Open **Subjects** to review the topic's concept notes and formula sheets.\n- **Practice**: Filter by difficulty in **Practice** (start with Easy/Medium, then Hard).\n- **Test Yourself**: Use **Mock Tests → Custom Question Count** to create a targeted drill.\n\n*Tip: Ask me specific questions like "Explain B-Tree vs B+ Tree", "Explain CIDR subnetting", "Give me practice questions on Dijkstra", or "Explain 3NF vs BCNF"!*`,
        isAI: false,
        provider: 'built-in-tutor',
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
