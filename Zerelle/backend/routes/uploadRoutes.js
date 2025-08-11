import express from 'express';
import csrf from 'csurf';

// Lazy loading for better performance
const multer = await import('multer').then(m => m.default);
const path = await import('path');
const fs = await import('fs');
const auth = await import('../middlewares/auth.js').then(m => m.default);
const User = await import('../models/User.js').then(m => m.default);

// CSRF protection middleware
const csrfProtection = csrf({ cookie: true });

const router = express.Router();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (_, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (_, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter for images
const fileFilter = (_, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: fileFilter
});

// Upload profile image
router.post('/profile-image', csrfProtection, auth, upload.single('profileImage'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete old profile image if exists
    if (user.profileImage) {
      const oldImagePath = path.join(__dirname, '../uploads', path.basename(user.profileImage));
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    // Update user profile with new image
    user.profileImage = `/uploads/${req.file.filename}`;
    await user.save();

    res.json({
      success: true,
      message: 'Profile image uploaded successfully',
      imageUrl: user.profileImage
    });

  } catch (error) {
    console.error('Profile image upload error:', error);
    res.status(500).json({ message: 'Failed to upload profile image' });
  }
});

// Upload skin analysis image
router.post('/skin-analysis', auth, upload.single('skinImage'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // In a real application, you would send this image to an AI service for analysis
    // For now, we'll simulate skin analysis
    const analysis = await simulateSkinAnalysis(req.file.path);

    res.json({
      success: true,
      message: 'Skin analysis completed',
      imageUrl: `/uploads/${req.file.filename}`,
      analysis: analysis
    });

  } catch (error) {
    console.error('Skin analysis upload error:', error);
    res.status(500).json({ message: 'Failed to analyze skin image' });
  }
});

// Upload multiple images for comparison
router.post('/comparison', auth, upload.array('images', 5), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No images provided' });
    }

    const imageUrls = req.files.map(file => `/uploads/${file.filename}`);
    
    // Simulate comparison analysis
    const comparison = await simulateComparisonAnalysis(req.files);

    res.json({
      success: true,
      message: 'Images uploaded for comparison',
      imageUrls: imageUrls,
      comparison: comparison
    });

  } catch (error) {
    console.error('Comparison upload error:', error);
    res.status(500).json({ message: 'Failed to process comparison images' });
  }
});

// Delete uploaded image
router.delete('/:filename', auth, async (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(uploadsDir, filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Remove file from filesystem
    fs.unlinkSync(filePath);

    // Update user profile if this was their profile image
    const user = await User.findById(req.user.id);
    if (user && user.profileImage && user.profileImage.includes(filename)) {
      user.profileImage = null;
      await user.save();
    }

    res.json({
      success: true,
      message: 'Image deleted successfully'
    });

  } catch (error) {
    console.error('Delete image error:', error);
    res.status(500).json({ message: 'Failed to delete image' });
  }
});

// Get user's uploaded images
router.get('/user-images', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const images = [];
    if (user.profileImage) {
      images.push({
        type: 'profile',
        url: user.profileImage,
        filename: path.basename(user.profileImage)
      });
    }

    res.json({
      success: true,
      images: images
    });

  } catch (error) {
    console.error('Get user images error:', error);
    res.status(500).json({ message: 'Failed to get user images' });
  }
});

// Simulate skin analysis (replace with actual AI service)
const simulateSkinAnalysis = async (_) => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 2000));

  return {
    skinType: 'combination',
    concerns: ['acne', 'pigmentation'],
    skinTone: 'medium',
    undertone: 'warm',
    recommendations: [
      'Gentle cleanser for combination skin',
      'Salicylic acid for acne',
      'Vitamin C for pigmentation',
      'SPF protection'
    ],
    confidence: 0.85
  };
};

// Simulate comparison analysis
const simulateComparisonAnalysis = async (files) => {
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Validate input files to prevent code injection
  if (!Array.isArray(files)) {
    throw new Error('Invalid input: files must be an array');
  }

  return {
    beforeAfter: {
      improvement: 0.75,
      areas: ['texture', 'tone', 'clarity']
    },
    recommendations: [
      'Continue current routine',
      'Consider adding retinol',
      'Increase SPF usage'
    ]
  };
};

export default router;
