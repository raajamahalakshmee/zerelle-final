const express = require('express');
const csrf = require('csurf');
const router = express.Router();
const auth = require('../middlewares/auth');
const User = require('../models/User');

// CSRF protection middleware
const csrfProtection = csrf({ cookie: true });

// AI-powered recommendation engine
const generateRecommendations = (quizData) => {
  const { skinType, concerns, skinTone, undertone, faceShape, piercings } = quizData;
  
  let recommendations = [];
  let routine = [];
  let skinHealth = 85;

  // Skin type based recommendations
  switch (skinType) {
    case 'oily':
      recommendations.push('Oil-free cleanser', 'Salicylic acid toner', 'Lightweight moisturizer');
      routine.push(
        { name: 'Gentle Foaming Cleanser', description: 'Remove excess oil without stripping' },
        { name: 'Salicylic Acid Toner', description: 'Unclog pores and control oil production' },
        { name: 'Oil-Free Moisturizer', description: 'Hydrate without adding shine' }
      );
      break;
    case 'dry':
      recommendations.push('Cream cleanser', 'Hyaluronic acid serum', 'Rich moisturizer');
      routine.push(
        { name: 'Cream Cleanser', description: 'Gentle cleansing without drying' },
        { name: 'Hyaluronic Acid Serum', description: 'Intense hydration boost' },
        { name: 'Rich Night Cream', description: 'Deep moisturizing and repair' }
      );
      break;
    case 'combination':
      recommendations.push('Balanced cleanser', 'Targeted treatments', 'Gel moisturizer');
      routine.push(
        { name: 'Balanced Cleanser', description: 'Clean without disrupting balance' },
        { name: 'Targeted Treatments', description: 'Address specific concerns in different zones' },
        { name: 'Gel Moisturizer', description: 'Lightweight hydration for all skin types' }
      );
      break;
    case 'sensitive':
      recommendations.push('Fragrance-free products', 'Calming ingredients', 'Barrier repair');
      routine.push(
        { name: 'Fragrance-Free Cleanser', description: 'Gentle cleansing for sensitive skin' },
        { name: 'Calming Serum', description: 'Reduce redness and irritation' },
        { name: 'Barrier Repair Cream', description: 'Strengthen skin\'s natural barrier' }
      );
      break;
    case 'mature':
      recommendations.push('Retinol treatment', 'Peptide serum', 'SPF protection');
      routine.push(
        { name: 'Retinol Treatment', description: 'Stimulate collagen production' },
        { name: 'Peptide Serum', description: 'Firm and plump skin' },
        { name: 'Broad Spectrum SPF', description: 'Protect against aging damage' }
      );
      break;
    default:
      recommendations.push('Gentle cleanser', 'Vitamin C serum', 'Daily moisturizer');
      routine.push(
        { name: 'Gentle Cleanser', description: 'Maintain skin\'s natural balance' },
        { name: 'Vitamin C Serum', description: 'Brighten and protect skin' },
        { name: 'Daily Moisturizer', description: 'Keep skin hydrated and healthy' }
      );
  }

  // Concern-based recommendations
  if (concerns.includes('acne')) {
    recommendations.push('Benzoyl peroxide spot treatment', 'Non-comedogenic products');
    routine.push(
      { name: 'Benzoyl Peroxide Treatment', description: 'Target active breakouts' }
    );
    skinHealth -= 10;
  }

  if (concerns.includes('aging')) {
    recommendations.push('Retinol serum', 'Collagen-boosting peptides');
    routine.push(
      { name: 'Retinol Serum', description: 'Reduce fine lines and wrinkles' }
    );
  }

  if (concerns.includes('pigmentation')) {
    recommendations.push('Vitamin C serum', 'Alpha arbutin treatment');
    routine.push(
      { name: 'Vitamin C Serum', description: 'Brighten and even skin tone' },
      { name: 'Alpha Arbutin Treatment', description: 'Target dark spots and hyperpigmentation' }
    );
  }

  if (concerns.includes('dryness')) {
    recommendations.push('Ceramide moisturizer', 'Occlusive night treatment');
    routine.push(
      { name: 'Ceramide Moisturizer', description: 'Restore skin\'s moisture barrier' }
    );
    skinHealth -= 5;
  }

  // Face shape styling recommendations
  const styleTips = {
    oval: "Your oval face shape is versatile! Try any jewelry style and consider layered necklaces.",
    round: "Add definition with angular jewelry and long earrings to elongate your face.",
    square: "Soften angles with rounded jewelry and consider hoop earrings.",
    heart: "Balance your wider forehead with chin-length earrings and V-neck necklaces.",
    diamond: "Your angular features look great with soft, rounded jewelry styles.",
    oblong: "Add width with stud earrings and shorter necklace styles."
  };

  // Piercing care recommendations
  const piercingCare = piercings.length > 0 ? [
    'Clean piercings twice daily with saline solution',
    'Avoid touching with dirty hands',
    'Use high-quality jewelry materials',
    'Don\'t remove jewelry during healing period'
  ] : [];

  return {
    skinType: skinType,
    primaryConcern: concerns[0] || 'general maintenance',
    routineType: concerns.length > 2 ? 'extensive' : 'moderate',
    recommendedIngredients: recommendations,
    routine: routine,
    styleTips: styleTips[faceShape] || "Consider your personal style preferences.",
    piercingCare: piercingCare,
    skinHealth: Math.max(skinHealth, 60),
    recommendations: recommendations,
    faceShapeAdvice: styleTips[faceShape] || "Your face shape is versatile for styling.",
    undertoneAdvice: `Your ${undertone} undertone works well with ${undertone === 'warm' ? 'gold and warm tones' : undertone === 'cool' ? 'silver and cool tones' : 'both warm and cool tones'}.`
  };
};

// Submit quiz and get AI recommendations
router.post('/submit', csrfProtection, auth, async (req, res) => {
  try {
    const { skinType, concerns, skinTone, undertone, faceShape, piercings } = req.body;
    
    // Validate required fields
    if (!skinType) {
      return res.status(400).json({ message: 'Skin type is required' });
    }

    // Generate AI recommendations
    const recommendations = generateRecommendations({
      skinType,
      concerns: concerns || [],
      skinTone,
      undertone,
      faceShape,
      piercings: piercings || []
    });

    // Update user profile
    const user = await User.findById(req.user.id);
    if (user) {
      user.skinProfile = {
        skinType,
        skinTone,
        undertone,
        faceShape,
        concerns: concerns || [],
        piercings: piercings || []
      };

      // Add to quiz history
      user.quizHistory.push({
        date: new Date(),
        answers: req.body,
        recommendations: recommendations
      });

      await user.save();
    }

    res.json({
      success: true,
      data: recommendations,
      message: 'Quiz submitted successfully!'
    });

  } catch (error) {
    console.error('Quiz submission error:', error);
    res.status(500).json({ message: 'Failed to submit quiz' });
  }
});

// Get quiz results for a user
router.get('/results', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const latestQuiz = user.quizHistory[user.quizHistory.length - 1];
    if (!latestQuiz) {
      return res.status(404).json({ message: 'No quiz results found' });
    }

    res.json({
      success: true,
      data: latestQuiz.recommendations
    });

  } catch (error) {
    console.error('Get quiz results error:', error);
    res.status(500).json({ message: 'Failed to get quiz results' });
  }
});

// Get quiz history
router.get('/history', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      data: user.quizHistory
    });

  } catch (error) {
    console.error('Get quiz history error:', error);
    res.status(500).json({ message: 'Failed to get quiz history' });
  }
});

// AI Chat endpoint for Zyra
router.post('/chat', csrfProtection, auth, async (req, res) => {
  try {
    const { message } = req.body;
    const user = await User.findById(req.user.id);
    
    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // Simple AI response logic (can be enhanced with OpenAI API)
    let response = '';
    const userMessage = message.toLowerCase();
    const skinProfile = user?.skinProfile || {};

    if (userMessage.includes('routine') || userMessage.includes('skincare')) {
      response = `Based on your ${skinProfile.skinType || 'skin type'}, I recommend a gentle cleanser, treatment serum, and moisturizer. Would you like specific product recommendations?`;
    } else if (userMessage.includes('product') || userMessage.includes('recommend')) {
      response = `For your ${skinProfile.skinType || 'skin type'}, I'd suggest products with gentle, non-irritating ingredients. What specific concerns are you looking to address?`;
    } else if (userMessage.includes('piercing') || userMessage.includes('jewelry')) {
      const piercings = skinProfile.piercings || [];
      if (piercings.length > 0) {
        response = `I see you have ${piercings.length} piercing(s). Make sure to clean them twice daily with saline solution and avoid touching with dirty hands.`;
      } else {
        response = `I don't see any piercings in your profile. Are you considering getting one? I can help you choose the best location!`;
      }
    } else if (userMessage.includes('face shape') || userMessage.includes('style')) {
      const faceShape = skinProfile.faceShape || 'oval';
      response = `Your ${faceShape} face shape is versatile for styling! Would you like specific jewelry or accessory recommendations?`;
    } else {
      response = "I'm here to help with your skincare and style journey! I can provide advice on routines, products, piercings, and styling. What would you like to know?";
    }

    res.json({
      success: true,
      response: response,
      timestamp: new Date()
    });

  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ message: 'Failed to process chat message' });
  }
});

module.exports = router;
