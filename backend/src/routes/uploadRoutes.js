const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');

// @desc    Upload file (Base64 / Document)
// @route   POST /api/upload
router.post('/', auth, rbac('faculty', 'admin'), async (req, res, next) => {
  try {
    const { name, type, size, data } = req.body;

    if (!data) {
      return res.status(400).json({ success: false, message: 'No file data received' });
    }

    // Return the data URL or stored reference
    res.json({
      success: true,
      data: {
        fileUrl: data, // Base64 Data URL (PDF / Word)
        fileName: name || 'Document',
        fileType: type || 'pdf',
        fileSize: size || '1.2 MB',
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Parse questions from uploaded document text / PDF questions
// @route   POST /api/upload/parse-questions
router.post('/parse-questions', auth, rbac('faculty', 'admin'), async (req, res, next) => {
  try {
    const { text, subjectId, topicId } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Document text is required' });
    }

    // Split text into question blocks based on standard formats: Q1., 1., Question 1:, etc.
    const rawBlocks = text.split(/(?:^|\n)(?:Q(?:uestion)?\s*\d+[\.\:\)]|\d+[\.\:\)])/i)
      .map(b => b.trim())
      .filter(b => b.length > 10);

    const parsedQuestions = rawBlocks.map((block, idx) => {
      const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
      let questionText = lines[0] || `Question ${idx + 1}`;
      const options = [];
      let correctAnswer = 'A';
      let explanation = '';

      // Check options A), B), C), D) or (A), (B), (C), (D)
      lines.slice(1).forEach(line => {
        const optMatch = line.match(/^[\(\[]?([A-D])[\)\]\.\:\-]\s*(.*)$/i);
        if (optMatch) {
          options.push({
            id: optMatch[1].toUpperCase(),
            text: optMatch[2] || `Option ${optMatch[1]}`,
          });
        } else if (/^(?:Ans|Answer|Correct)\s*[\:\-]?\s*([A-D])/i.test(line)) {
          const ansMatch = line.match(/^(?:Ans|Answer|Correct)\s*[\:\-]?\s*([A-D])/i);
          if (ansMatch) correctAnswer = ansMatch[1].toUpperCase();
        } else if (/^(?:Expl|Explanation|Solution)\s*[\:\-]?\s*(.*)$/i.test(line)) {
          explanation = line.replace(/^(?:Expl|Explanation|Solution)\s*[\:\-]?\s*/i, '');
        } else if (options.length === 0) {
          questionText += ' ' + line;
        }
      });

      // Default fallback options if none matched
      if (options.length === 0) {
        options.push(
          { id: 'A', text: 'Option A' },
          { id: 'B', text: 'Option B' },
          { id: 'C', text: 'Option C' },
          { id: 'D', text: 'Option D' }
        );
      }

      return {
        subject: subjectId,
        topic: topicId,
        type: 'MCQ',
        difficulty: 'medium',
        level: 1,
        questionText,
        options,
        correctAnswer,
        explanation: explanation || 'Refer to the uploaded study material for complete analysis.',
        marks: 1,
        negativeMarks: 0.33,
        createdBy: req.user.id,
      };
    });

    res.json({
      success: true,
      count: parsedQuestions.length,
      data: parsedQuestions,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
