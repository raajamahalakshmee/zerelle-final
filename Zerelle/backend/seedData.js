const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');
const User = require('./models/User');

const sampleProducts = [
  {
    name: "Gentle Foaming Cleanser",
    brand: "CeraVe",
    description: "A gentle, non-irritating cleanser that removes dirt and oil without stripping the skin\'s natural moisture barrier.",
    category: "cleanser",
    price: 14.99,
    size: "12 oz",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
    skinType: "all",
    skinConcerns: ["dryness", "sensitivity"],
    ingredients: ["Ceramides", "Hyaluronic Acid", "Glycerin"],
    keyIngredients: ["Ceramides", "Hyaluronic Acid"],
    benefits: ["Hydrating", "Gentle", "Non-comedogenic"],
    howToUse: "Apply to damp skin, massage gently, and rinse thoroughly.",
    rating: 4.5,
    reviewCount: 1250,
    isFeatured: true,
    crueltyFree: true,
    fragranceFree: true,
    texture: "foam",
    timeOfDay: ["morning", "evening"],
    frequency: "daily"
  },
  {
    name: "Vitamin C Serum",
    brand: "The Ordinary",
    description: "A potent vitamin C serum that brightens skin and reduces the appearance of dark spots and uneven skin tone.",
    category: "serum",
    price: 23.00,
    size: "30ml",
    image: "https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=400",
    skinType: "all",
    skinConcerns: ["pigmentation", "dullness", "aging"],
    ingredients: ["Ascorbic Acid", "Alpha Tocopherol", "Ferulic Acid"],
    keyIngredients: ["Ascorbic Acid", "Ferulic Acid"],
    benefits: ["Brightening", "Anti-aging", "Antioxidant"],
    howToUse: "Apply 4-5 drops to clean skin in the morning, before moisturizer.",
    rating: 4.3,
    reviewCount: 890,
    isFeatured: true,
    crueltyFree: true,
    vegan: true,
    texture: "serum",
    timeOfDay: ["morning"],
    frequency: "daily"
  },
  {
    name: "Daily Moisturizing Lotion",
    brand: "Cetaphil",
    description: "A lightweight, non-greasy moisturizer that provides 24-hour hydration for normal to dry skin.",
    category: "moisturizer",
    price: 16.99,
    size: "16 oz",
    image: "https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=400",
    skinType: "normal",
    skinConcerns: ["dryness"],
    ingredients: ["Glycerin", "Petrolatum", "Dimethicone"],
    keyIngredients: ["Glycerin", "Petrolatum"],
    benefits: ["Hydrating", "Non-greasy", "Long-lasting"],
    howToUse: "Apply liberally to clean skin as often as needed.",
    rating: 4.2,
    reviewCount: 2100,
    isFeatured: false,
    crueltyFree: true,
    fragranceFree: true,
    texture: "lotion",
    timeOfDay: ["morning", "evening"],
    frequency: "daily"
  },
  {
    name: "SPF 50+ Sunscreen",
    brand: "La Roche-Posay",
    description: "A broad-spectrum sunscreen that provides high protection against UVA and UVB rays while being gentle on sensitive skin.",
    category: "sunscreen",
    price: 29.99,
    size: "50ml",
    image: "https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=400",
    skinType: "sensitive",
    skinConcerns: ["sensitivity"],
    ingredients: ["Avobenzone", "Octocrylene", "Oxybenzone"],
    keyIngredients: ["Avobenzone", "Octocrylene"],
    benefits: ["Broad-spectrum protection", "Gentle", "Non-comedogenic"],
    howToUse: "Apply 15 minutes before sun exposure and reapply every 2 hours.",
    rating: 4.6,
    reviewCount: 1560,
    isFeatured: true,
    crueltyFree: true,
    fragranceFree: true,
    spf: 50,
    texture: "lotion",
    timeOfDay: ["morning"],
    frequency: "daily"
  },
  {
    name: "BHA Liquid Exfoliant",
    brand: "Paula's Choice",
    description: "A gentle exfoliating toner that unclogs pores and smooths skin texture with salicylic acid.",
    category: "exfoliator",
    price: 32.00,
    size: "118ml",
    image: "https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=400",
    skinType: "combination",
    skinConcerns: ["large_pores", "blackheads", "uneven_texture"],
    ingredients: ["Salicylic Acid", "Betaine Salicylate", "Willow Bark Extract"],
    keyIngredients: ["Salicylic Acid", "Betaine Salicylate"],
    benefits: ["Exfoliating", "Pore-refining", "Smoothing"],
    howToUse: "Apply to clean skin with a cotton pad, avoiding the eye area.",
    rating: 4.4,
    reviewCount: 2340,
    isFeatured: true,
    crueltyFree: true,
    vegan: true,
    texture: "liquid",
    timeOfDay: ["evening"],
    frequency: "daily"
  },
  {
    name: "Hydrating Face Mask",
    brand: "Laneige",
    description: "An overnight hydrating mask that deeply moisturizes and plumps the skin while you sleep.",
    category: "mask",
    price: 25.00,
    size: "70ml",
    image: "https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=400",
    skinType: "dry",
    skinConcerns: ["dryness", "dullness"],
    ingredients: ["Hyaluronic Acid", "Ceramides", "Squalane"],
    keyIngredients: ["Hyaluronic Acid", "Ceramides"],
    benefits: ["Deep hydration", "Plumping", "Overnight repair"],
    howToUse: "Apply a thin layer to clean skin as the final step in your evening routine.",
    rating: 4.1,
    reviewCount: 670,
    isFeatured: false,
    crueltyFree: false,
    fragranceFree: false,
    texture: "gel",
    timeOfDay: ["evening"],
    frequency: "weekly"
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zerelle');
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${insertedProducts.length} products`);

    // Create a test user
    const testUser = new User({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      skinProfile: {
        skinType: 'combination',
        skinTone: 'medium',
        undertone: 'neutral',
        faceShape: 'oval',
        concerns: ['acne', 'pigmentation']
      }
    });

    await testUser.save();
    console.log('Created test user: test@example.com / password123');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
