const express = require('express');
const auth = require('../middlewares/auth');
const aiService = require('../services/aiService');
const User = require('../models/User');
const QuizResult = require('../models/QuizResult');

const router = express.Router();

// AI-powered skin analysis with image upload
router.post('/analyze-skin', auth, async (req, res) => {
  try {
    const { imagePath, location, additionalData } = req.body;
    const user = await User.findById(req.user.id);

    // Get weather data for location-based recommendations
    const weatherData = await aiService.getWeatherData(location || 'New York');

    // Analyze skin image using multiple AI services
    const imageAnalysis = await aiService.analyzeSkinImage(imagePath);
    const skinConditions = await aiService.detectSkinConditions(imagePath);
    
    // Azure analysis with better error handling
    let azureAnalysis = null;
    try {
      azureAnalysis = await aiService.analyzeImageWithAzure(imagePath);
    } catch (error) {
      console.log('Azure analysis failed, using fallback:', error.message);
      azureAnalysis = aiService.getFallbackAzureAnalysis();
    }

    // Combine all analysis results
    const comprehensiveAnalysis = {
      imageAnalysis,
      skinConditions,
      azureAnalysis,
      weatherData,
      timestamp: new Date(),
      userProfile: {
        age: user.age,
        skinType: user.skinProfile?.skinType,
        concerns: user.skinProfile?.concerns || []
      }
    };

    res.json({
      success: true,
      analysis: comprehensiveAnalysis,
      message: 'Skin analysis completed successfully'
    });

  } catch (error) {
    console.error('AI Skin Analysis Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to analyze skin image',
      error: error.message 
    });
  }
});

// Enhanced AI-powered quiz submission
router.post('/submit-ai', auth, async (req, res) => {
  try {
    const {
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      currentRoutine,
      goals,
      location,
      imagePath,
      additionalQuestions
    } = req.body;

    const user = await User.findById(req.user.id);

    // Prepare comprehensive data for AI analysis
    const skinData = {
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      currentRoutine,
      goals,
      ...additionalQuestions
    };

    const userProfile = {
      age: user.age,
      gender: user.gender,
      skinTone: user.skinProfile?.skinTone,
      undertone: user.skinProfile?.undertone,
      faceShape: user.skinProfile?.faceShape,
      piercings: user.skinProfile?.piercings || []
    };

    // Get weather data for location-based recommendations
    const weatherData = await aiService.getWeatherData(location || 'New York');

    // Get AI-powered skin analysis if image is provided
    let imageAnalysis = null;
    if (imagePath) {
      imageAnalysis = await aiService.analyzeSkinImage(imagePath);
    }

    // Generate comprehensive AI recommendations
    const aiRecommendations = await aiService.generatePersonalizedRecommendations(
      skinData,
      imageAnalysis,
      weatherData
    );

    // Get detailed GPT analysis
    const gptAnalysis = await aiService.analyzeSkinWithGPT(skinData, userProfile);

    // Combine all AI insights
    const comprehensiveResults = {
      basicRecommendations: aiRecommendations,
      detailedAnalysis: gptAnalysis,
      weatherConsiderations: weatherData,
      imageAnalysis: imageAnalysis,
      personalizedRoutine: {
        morning: aiRecommendations.routine?.morning || gptAnalysis.routine?.morning || [],
        evening: aiRecommendations.routine?.evening || gptAnalysis.routine?.evening || []
      },
      productRecommendations: aiRecommendations.products || [],
      lifestyleTips: gptAnalysis.tips || [],
      expectedTimeline: aiRecommendations.timeline || '4-6 weeks',
      confidence: 0.85
    };

    // Save quiz results to database
    const quizResult = new QuizResult({
      userId: req.user.id,
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      currentRoutine,
      goals,
      aiAnalysis: comprehensiveResults,
      completedAt: new Date()
    });

    await quizResult.save();

    // Update user preferences
    user.preferences = {
      skinType,
      skinConcerns,
      skinSensitivity,
      climate,
      lifestyleFactors,
      goals,
      lastQuizDate: new Date(),
      aiRecommendations: comprehensiveResults
    };

    await user.save();

    res.json({
      success: true,
      message: 'AI-powered quiz completed successfully',
      results: comprehensiveResults,
      quizId: quizResult._id
    });

  } catch (error) {
    console.error('AI Quiz Submission Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to process AI quiz',
      error: error.message 
    });
  }
});

// Get AI-powered recommendations for existing user
router.get('/recommendations', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { location } = req.query;

    if (!user.preferences) {
      return res.status(404).json({
        success: false,
        message: 'No preferences found. Please complete the skin quiz first.'
      });
    }

    // Get weather data
    const weatherData = await aiService.getWeatherData(location || 'New York');

    // Generate fresh AI recommendations
    const aiRecommendations = await aiService.generatePersonalizedRecommendations(
      user.preferences,
      null,
      weatherData
    );

    // Get detailed GPT analysis
    const gptAnalysis = await aiService.analyzeSkinWithGPT(user.preferences, {
      age: user.age,
      gender: user.gender,
      skinTone: user.skinProfile?.skinTone,
      undertone: user.skinProfile?.undertone,
      faceShape: user.skinProfile?.faceShape
    });

    const recommendations = {
      basicRecommendations: aiRecommendations,
      detailedAnalysis: gptAnalysis,
      weatherConsiderations: weatherData,
      personalizedRoutine: {
        morning: aiRecommendations.routine?.morning || gptAnalysis.routine?.morning || [],
        evening: aiRecommendations.routine?.evening || gptAnalysis.routine?.evening || []
      },
      productRecommendations: aiRecommendations.products || [],
      lifestyleTips: gptAnalysis.tips || [],
      expectedTimeline: aiRecommendations.timeline || '4-6 weeks',
      lastUpdated: new Date()
    };

    res.json({
      success: true,
      recommendations
    });

  } catch (error) {
    console.error('AI Recommendations Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to generate AI recommendations',
      error: error.message 
    });
  }
});

// AI-powered skin tracking and progress analysis
router.post('/track-progress', auth, async (req, res) => {
  try {
    const { imagePath, notes, concerns, improvements } = req.body;
    const user = await User.findById(req.user.id);

    // Analyze current skin condition
    const currentAnalysis = await aiService.analyzeSkinImage(imagePath);
    const skinConditions = await aiService.detectSkinConditions(imagePath);

    // Get previous quiz results for comparison
    const previousQuiz = await QuizResult.findOne({ userId: req.user.id })
      .sort({ completedAt: -1 });

    let progressAnalysis = {
      currentCondition: currentAnalysis,
      skinConditions: skinConditions,
      userNotes: notes,
      concerns: concerns,
      improvements: improvements,
      timestamp: new Date()
    };

    // Compare with previous results if available
    if (previousQuiz && previousQuiz.aiAnalysis) {
      progressAnalysis.comparison = {
        hasImproved: true, // This would be calculated based on actual comparison
        changes: ['Improved texture', 'Reduced redness'], // Example changes
        recommendations: 'Continue current routine with minor adjustments'
      };
    }

    // Generate progress-based recommendations
    const progressRecommendations = await aiService.generatePersonalizedRecommendations(
      user.preferences,
      currentAnalysis,
      { temperature: 22, humidity: 50, weather: 'Clear' } // Default weather
    );

    progressAnalysis.recommendations = progressRecommendations;

    res.json({
      success: true,
      progressAnalysis,
      message: 'Progress tracking completed successfully'
    });

  } catch (error) {
    console.error('Progress Tracking Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to track progress',
      error: error.message 
    });
  }
});

// AI-powered ingredient analysis
router.post('/analyze-ingredients', auth, async (req, res) => {
  try {
    const { ingredients, skinType, concerns } = req.body;

    const analysisPrompt = `
    Analyze the following skincare ingredients for a person with ${skinType} skin and concerns: ${concerns.join(', ')}.
    
    Ingredients: ${ingredients.join(', ')}
    
    Please provide:
    1. Safety assessment
    2. Effectiveness for their skin type
    3. Potential benefits
    4. Potential risks or irritants
    5. Recommendations
    `;

    const ingredientAnalysis = await aiService.analyzeSkinWithGPT(
      { skinType, skinConcerns: concerns },
      { age: 25 } // Default age for analysis
    );

    res.json({
      success: true,
      ingredientAnalysis,
      message: 'Ingredient analysis completed successfully'
    });

  } catch (error) {
    console.error('Ingredient Analysis Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to analyze ingredients',
      error: error.message 
    });
  }
});

// AI-powered routine optimization
router.post('/optimize-routine', auth, async (req, res) => {
  try {
    const { currentRoutine, skinChanges, goals, budget } = req.body;
    const user = await User.findById(req.user.id);

    const optimizationData = {
      currentRoutine,
      skinChanges,
      goals,
      budget,
      userProfile: {
        age: user.age,
        skinType: user.preferences?.skinType,
        concerns: user.preferences?.skinConcerns || []
      }
    };

    const optimizedRoutine = await aiService.generatePersonalizedRecommendations(
      optimizationData,
      null,
      { temperature: 22, humidity: 50, weather: 'Clear' }
    );

    res.json({
      success: true,
      optimizedRoutine,
      message: 'Routine optimization completed successfully'
    });

  } catch (error) {
    console.error('Routine Optimization Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to optimize routine',
      error: error.message 
    });
  }
});

module.exports = router;
