import express from 'express';
import csrf from 'csurf';

const router = express.Router();

// Lazy loading for better performance
const auth = await import('../middlewares/auth.js').then(m => m.default);
const User = await import('../models/User.js').then(m => m.default);
const QuizResult = await import('../models/QuizResult.js').then(m => m.default);

// CSRF protection middleware
const csrfProtection = csrf({ cookie: true });

// Save user preferences
router.post('/', csrfProtection, auth, async (req, res) => {
  try {
    const { skinType, skinConcerns, skinSensitivity, climate, lifestyleFactors, goals } = req.body;
    
    const user = await User.findById(req.user.id);
    
    user.preferences = {
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      goals,
      updatedAt: new Date()
    };
    
    await user.save();
    
    res.json({
      success: true,
      message: 'Preferences saved successfully',
      preferences: user.preferences
    });
    
  } catch (error) {
    console.error('Save preferences error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user preferences
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    res.json({
      preferences: user.preferences || {},
      hasPreferences: !!user.preferences
    });
    
  } catch (error) {
    console.error('Get preferences error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user preferences
router.put('/', csrfProtection, auth, async (req, res) => {
  try {
    const { skinType, skinConcerns, skinSensitivity, climate, lifestyleFactors, goals } = req.body;
    
    const user = await User.findById(req.user.id);
    
    user.preferences = {
      ...user.preferences,
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      goals,
      updatedAt: new Date()
    };
    
    await user.save();
    
    res.json({
      success: true,
      message: 'Preferences updated successfully',
      preferences: user.preferences
    });
    
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Save quiz results
router.post('/quiz-results', auth, async (req, res) => {
  try {
    const {
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      currentRoutine,
      goals,
      recommendations
    } = req.body;
    
    const quizResult = new QuizResult({
      userId: req.user.id,
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      currentRoutine,
      goals,
      recommendations,
      completedAt: new Date()
    });
    
    await quizResult.save();
    
    // Update user preferences
    const user = await User.findById(req.user.id);
    user.preferences = {
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      goals,
      updatedAt: new Date()
    };
    await user.save();
    
    res.json({
      success: true,
      message: 'Quiz results saved successfully',
      quizResult
    });
    
  } catch (error) {
    console.error('Save quiz results error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get quiz history
router.get('/quiz-history', auth, async (req, res) => {
  try {
    const quizResults = await QuizResult.find({ userId: req.user.id })
      .sort({ completedAt: -1 })
      .limit(10);
    
    res.json(quizResults);
    
  } catch (error) {
    console.error('Get quiz history error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get latest quiz result
router.get('/latest-quiz', auth, async (req, res) => {
  try {
    const latestQuiz = await QuizResult.findOne({ userId: req.user.id })
      .sort({ completedAt: -1 });
    
    if (!latestQuiz) {
      return res.status(404).json({ message: 'No quiz results found' });
    }
    
    res.json(latestQuiz);
    
  } catch (error) {
    console.error('Get latest quiz error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
