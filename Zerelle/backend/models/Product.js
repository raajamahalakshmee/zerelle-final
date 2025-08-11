const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['cleanser', 'toner', 'serum', 'moisturizer', 'sunscreen', 'mask', 'exfoliator', 'treatment', 'eye_cream', 'lip_care']
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  size: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    required: true
  },
  images: [{
    type: String
  }],
  skinType: {
    type: String,
    enum: ['oily', 'dry', 'combination', 'normal', 'sensitive', 'mature', 'all'],
    default: 'all'
  },
  skinConcerns: [{
    type: String,
    enum: ['acne', 'pigmentation', 'dullness', 'aging', 'dryness', 'sensitivity', 'large_pores', 'uneven_texture', 'redness', 'oiliness', 'scars', 'blackheads']
  }],
  ingredients: [{
    type: String,
    trim: true
  }],
  keyIngredients: [{
    type: String,
    trim: true
  }],
  benefits: [{
    type: String,
    trim: true
  }],
  howToUse: {
    type: String
  },
  warnings: [{
    type: String
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  availability: {
    type: String,
    enum: ['in_stock', 'out_of_stock', 'discontinued'],
    default: 'in_stock'
  },
  crueltyFree: {
    type: Boolean,
    default: false
  },
  vegan: {
    type: Boolean,
    default: false
  },
  fragranceFree: {
    type: Boolean,
    default: false
  },
  parabenFree: {
    type: Boolean,
    default: false
  },
  sulfateFree: {
    type: Boolean,
    default: false
  },
  spf: {
    type: Number,
    min: 0
  },
  texture: {
    type: String,
    enum: ['gel', 'cream', 'lotion', 'oil', 'serum', 'foam', 'balm', 'powder']
  },
  finish: {
    type: String,
    enum: ['matte', 'dewy', 'natural', 'satin']
  },
  seasonality: [{
    type: String,
    enum: ['spring', 'summer', 'fall', 'winter', 'all_year']
  }],
  timeOfDay: [{
    type: String,
    enum: ['morning', 'evening', 'both']
  }],
  frequency: {
    type: String,
    enum: ['daily', 'weekly', 'as_needed']
  }
}, {
  timestamps: true
});

// Index for search functionality
productSchema.index({
  name: 'text',
  description: 'text',
  brand: 'text',
  ingredients: 'text'
});

// Virtual for formatted price
productSchema.virtual('formattedPrice').get(function() {
  return `${this.currency} ${this.price.toFixed(2)}`;
});

// Virtual for average rating
productSchema.virtual('averageRating').get(function() {
  return this.rating > 0 ? (this.rating / this.reviewCount).toFixed(1) : 0;
});

module.exports = mongoose.model('Product', productSchema);
