const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  profileImage: {
    type: String,
    default: null
  },
  skinProfile: {
    skinType: {
      type: String,
      enum: ['oily', 'dry', 'combination', 'normal', 'sensitive', 'mature'],
      default: null
    },
    skinTone: {
      type: String,
      enum: ['fair', 'light', 'medium_light', 'medium', 'medium_dark', 'dark', 'very_dark'],
      default: null
    },
    undertone: {
      type: String,
      enum: ['cool', 'warm', 'neutral'],
      default: null
    },
    faceShape: {
      type: String,
      enum: ['oval', 'round', 'square', 'heart', 'diamond', 'oblong'],
      default: null
    },
    concerns: [{
      type: String,
      enum: ['acne', 'pigmentation', 'dullness', 'aging', 'dryness', 'sensitivity', 'large_pores', 'uneven_texture', 'redness', 'oiliness', 'scars', 'blackheads']
    }],
    piercings: [{
      type: String,
      enum: ['ear_lobe', 'ear_cartilage', 'nose_side', 'nose_septum', 'lip_side', 'lip_center', 'eyebrow', 'tongue']
    }]
  },
  preferences: {
    budget: {
      type: String,
      enum: ['budget', 'mid-range', 'luxury'],
      default: 'mid-range'
    },
    routineComplexity: {
      type: String,
      enum: ['minimal', 'moderate', 'extensive'],
      default: 'moderate'
    },
    preferredIngredients: [String],
    allergies: [String],
    lifestyle: {
      type: String,
      enum: ['active', 'sedentary', 'mixed'],
      default: 'mixed'
    }
  },
  quizHistory: [{
    date: {
      type: Date,
      default: Date.now
    },
    answers: mongoose.Schema.Types.Mixed,
    recommendations: mongoose.Schema.Types.Mixed
  }],
  savedProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  wishlist: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Get user profile without sensitive data
userSchema.methods.getPublicProfile = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

module.exports = mongoose.model('User', userSchema);
