const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// @desc    Chat with AI assistant
router.post('/chat', auth, async (req, res, next) => {
  try {
    const { message, context } = req.body;
    const { aiProvider } = require('../config/env');

    // Mock response for development
    if (aiProvider === 'mock' || !process.env.AI_API_KEY) {
      const responses = {
        default: `That's a great question! Here's a simplified explanation:\n\n${message}\n\nThis concept is fundamental in GATE CSE preparation. I recommend practicing related problems to strengthen your understanding.\n\n**Key Points:**\n- Review the core definitions\n- Practice with examples\n- Solve previous year questions on this topic\n\nWould you like me to generate some practice questions on this topic?`,
      };

      return res.json({
        success: true,
        data: {
          response: responses.default,
          isAI: false,
          provider: 'mock',
        },
      });
    }

    // Placeholder for real AI integration
    res.json({
      success: true,
      data: {
        response: 'AI integration is not yet configured. Please set AI_API_KEY in environment variables.',
        isAI: false,
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
