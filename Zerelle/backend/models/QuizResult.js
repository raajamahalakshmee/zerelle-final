const mongoose = require('mongoose');

const quizResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  skinType: {
    type: String,
    enum: ['oily', 'dry', 'combination', 'normal', 'sensitive', 'mature'],
    required: true
  },
  skinConcerns: [{
    type: String,
    enum: ['acne', 'pigmentation', 'dullness', 'aging', 'dryness', 'sensitivity', 'large_pores', 'uneven_texture', 'redness', 'oiliness', 'scars', 'blackheads']
  }],
  skinSensitivity: {
    type: String,
    enum: ['low', 'moderate', 'high'],
    required: true
  },
  climate: {
    type: String,
    enum: ['dry', 'humid', 'cold', 'hot', 'temperate'],
    required: true
  },
  lifestyleFactors: [{
    type: String,
    enum: ['stress', 'pollution', 'sun_exposure', 'indoor_heating', 'air_conditioning', 'exercise', 'diet', 'sleep', 'smoking', 'alcohol']
  }],
  currentRoutine: {
    type: String,
    enum: ['none', 'basic', 'moderate', 'advanced'],
    required: true
  },
  goals: [{
    type: String,
    enum: ['clear_acne', 'reduce_wrinkles', 'even_skin_tone', 'hydrate', 'brighten', 'reduce_redness', 'minimize_pores', 'anti_aging', 'maintain_health', 'prevent_damage']
  }],
  recommendations: {
    cleanser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    toner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    serum: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    moisturizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    sunscreen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    treatment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    }
  },
  routineTips: [{
    type: String
  }],
  completedAt: {
    type: Date,
    default: Date.now
  },
  score: {
    type: Number,
    min: 0,
    max: 100
  },
  confidence: {
    type: Number,
    min: 0,
    max: 1
  }
}, {
  timestamps: true
});

// Index for quick user quiz history lookup
quizResultSchema.index({ userId: 1, completedAt: -1 });

// Virtual for time since completion
quizResultSchema.virtual('daysSinceCompletion').get(function() {
  const now = new Date();
  const diffTime = Math.abs(now - this.completedAt);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for formatted completion date
quizResultSchema.virtual('formattedDate').get(function() {
  return this.completedAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
});

module.exports = mongoose.model('QuizResult', quizResultSchema);
