const express = require('express');
const auth = require('../middlewares/auth');
const Product = require('../models/Product');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const { category, skinType, skinConcern, search, page = 1, limit = 12 } = req.query;
    
    let query = {};
    
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }
    
    if (skinType) {
      query.skinType = { $regex: skinType, $options: 'i' };
    }
    
    if (skinConcern) {
      query.skinConcerns = { $in: [skinConcern] };
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }
    
    const skip = (page - 1) * limit;
    
    const products = await Product.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });
    
    const total = await Product.countDocuments(query);
    
    res.json({
      products,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalProducts: total,
        hasNext: skip + products.length < total,
        hasPrev: page > 1
      }
    });
    
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
    
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get product recommendations
router.get('/recommendations', auth, async (req, res) => {
  try {
    // Get user preferences from quiz results
    const user = req.user;
    
    // For now, return featured products
    // In a real app, this would use the recommendation engine
    const recommendations = await Product.find({ isFeatured: true })
      .limit(6)
      .sort({ rating: -1 });
    
    res.json(recommendations);
    
  } catch (error) {
    console.error('Get recommendations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search products
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }
    
    const products = await Product.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { brand: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } }
      ]
    }).limit(20);
    
    res.json(products);
    
  } catch (error) {
    console.error('Search products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get product categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories.filter(cat => cat));
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get skin types
router.get('/skin-types/list', async (req, res) => {
  try {
    const skinTypes = await Product.distinct('skinType');
    res.json(skinTypes.filter(type => type));
  } catch (error) {
    console.error('Get skin types error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get skin concerns
router.get('/concerns/list', async (req, res) => {
  try {
    const concerns = await Product.distinct('skinConcerns');
    const allConcerns = [...new Set(concerns.flat().filter(c => c))];
    res.json(allConcerns);
  } catch (error) {
    console.error('Get concerns error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
