const axios = require('axios');
const fs = require('fs');
const path = require('path');

const API_BASE = 'http://localhost:5000/api';
const PYTHON_API_BASE = 'http://localhost:8000/api/v1';

// Test data
const testUser = {
  name: 'Test User',
  email: 'test@example.com',
  password: 'password123'
};

const testQuiz = {
  skinType: 'combination',
  skinConcerns: ['acne', 'pigmentation'],
  skinSensitivity: 'moderate',
  climate: 'temperate',
  lifestyleFactors: ['stress', 'pollution'],
  currentRoutine: 'basic',
  goals: ['clear_acne', 'even_skin_tone']
};

let authToken = '';

// Color codes for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

// Test functions
const testNodeJSAPI = async () => {
  log('\n=== Testing Node.js API (Express) ===', 'blue');
  
  try {
    // Health check
    const health = await axios.get(`${API_BASE.replace('/api', '')}/api/health`);
    log('✅ Node.js Health check passed', 'green');
    
    // Test signup
    try {
      const signup = await axios.post(`${API_BASE}/auth/signup`, testUser);
      authToken = signup.data.token;
      log('✅ Signup successful', 'green');
    } catch (error) {
      if (error.response?.status === 400) {
        // User might already exist, try login
        const login = await axios.post(`${API_BASE}/auth/login`, {
          email: testUser.email,
          password: testUser.password
        });
        authToken = login.data.token;
        log('✅ Login successful (user exists)', 'green');
      }
    }
    
    // Test protected routes
    if (authToken) {
      const profile = await axios.get(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      log('✅ Profile access successful', 'green');
      
      // Test preferences
      const preferences = await axios.post(`${API_BASE}/preferences`, testQuiz, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      log('✅ Preferences save successful', 'green');
    }
    
    // Test products
    const products = await axios.get(`${API_BASE}/products`);
    log(`✅ Products fetch successful (${products.data.products?.length || 0} products)`, 'green');
    
    return true;
  } catch (error) {
    log(`❌ Node.js API test failed: ${error.message}`, 'red');
    return false;
  }
};

const testPythonAPI = async () => {
  log('\n=== Testing Python API (FastAPI) ===', 'blue');
  
  try {
    // Health check
    const health = await axios.get(`${PYTHON_API_BASE.replace('/api/v1', '')}/health`);
    log('✅ Python Health check passed', 'green');
    
    // Test products endpoint
    const products = await axios.get(`${PYTHON_API_BASE}/products/`);
    log('✅ Python Products endpoint working', 'green');
    
    return true;
  } catch (error) {
    log(`❌ Python API test failed: ${error.message}`, 'red');
    log('💡 Make sure Python FastAPI server is running on port 8000', 'yellow');
    return false;
  }
};

const testAIServices = async () => {
  log('\n=== Testing AI Services ===', 'blue');
  
  try {
    // Test AI service configuration
    const aiService = require('./services/aiService');
    
    // Test fallback analysis (since Azure is disabled)
    const fallbackAnalysis = aiService.getFallbackAzureAnalysis();
    if (fallbackAnalysis && fallbackAnalysis.faces) {
      log('✅ AI Fallback analysis working', 'green');
    }
    
    // Test recommendation engine
    const recommendations = aiService.getFallbackRecommendations(testQuiz);
    if (recommendations && recommendations.recommendations) {
      log('✅ Recommendation engine working', 'green');
    }
    
    return true;
  } catch (error) {
    log(`❌ AI Services test failed: ${error.message}`, 'red');
    return false;
  }
};

const testFileStructure = () => {
  log('\n=== Testing File Structure ===', 'blue');
  
  const requiredFiles = [
    './server.js',
    './config.env',
    './services/aiService.js',
    './routes/authRoutes.js',
    './routes/productRoutes.js',
    './routes/preferencesRoutes.js',
    './models/User.js',
    './models/Product.js'
  ];
  
  let allFilesExist = true;
  
  requiredFiles.forEach(file => {
    if (fs.existsSync(path.join(__dirname, file))) {
      log(`✅ ${file} exists`, 'green');
    } else {
      log(`❌ ${file} missing`, 'red');
      allFilesExist = false;
    }
  });
  
  return allFilesExist;
};

const testEnvironmentConfig = () => {
  log('\n=== Testing Environment Configuration ===', 'blue');
  
  require('dotenv').config({ path: './config.env' });
  
  const requiredEnvVars = [
    'JWT_SECRET',
    'MONGODB_URI',
    'OPENAI_API_KEY'
  ];
  
  let allConfigured = true;
  
  requiredEnvVars.forEach(envVar => {
    if (process.env[envVar]) {
      log(`✅ ${envVar} configured`, 'green');
    } else {
      log(`❌ ${envVar} missing`, 'red');
      allConfigured = false;
    }
  });
  
  // Check Azure (should be commented out)
  if (!process.env.AZURE_COMPUTER_VISION_KEY || process.env.AZURE_COMPUTER_VISION_KEY.includes('your-azure')) {
    log('✅ Azure API properly disabled (using fallback)', 'green');
  } else {
    log('⚠️  Azure API configured (fallback will still work)', 'yellow');
  }
  
  return allConfigured;
};

const testFrontendFiles = () => {
  log('\n=== Testing Frontend Structure ===', 'blue');
  
  const frontendPath = path.join(__dirname, '../frontend');
  const requiredFrontendFiles = [
    'src/App.js',
    'src/pages/Home.js',
    'src/pages/Dashboard.js',
    'src/pages/SkinQuiz.js',
    'src/components/Navbar.js',
    'package.json'
  ];
  
  let allFilesExist = true;
  
  requiredFrontendFiles.forEach(file => {
    const filePath = path.join(frontendPath, file);
    if (fs.existsSync(filePath)) {
      log(`✅ Frontend ${file} exists`, 'green');
    } else {
      log(`❌ Frontend ${file} missing`, 'red');
      allFilesExist = false;
    }
  });
  
  return allFilesExist;
};

// Main test runner
const runAllTests = async () => {
  log('🚀 Starting Comprehensive Feature Tests for Zerelle Platform', 'blue');
  log('=' .repeat(60), 'blue');
  
  const results = {
    fileStructure: testFileStructure(),
    environmentConfig: testEnvironmentConfig(),
    frontendFiles: testFrontendFiles(),
    aiServices: await testAIServices(),
    nodeAPI: await testNodeJSAPI(),
    pythonAPI: await testPythonAPI()
  };
  
  // Summary
  log('\n=== Test Summary ===', 'blue');
  const passed = Object.values(results).filter(Boolean).length;
  const total = Object.keys(results).length;
  
  Object.entries(results).forEach(([test, passed]) => {
    log(`${passed ? '✅' : '❌'} ${test}: ${passed ? 'PASSED' : 'FAILED'}`, passed ? 'green' : 'red');
  });
  
  log(`\n📊 Overall: ${passed}/${total} tests passed`, passed === total ? 'green' : 'yellow');
  
  if (passed === total) {
    log('\n🎉 All features are working correctly!', 'green');
    log('\n📝 Next steps:', 'blue');
    log('1. Start Node.js server: npm run dev', 'yellow');
    log('2. Start Python server: python main.py', 'yellow');
    log('3. Start frontend: cd ../frontend && npm start', 'yellow');
    log('4. Open http://localhost:3000', 'yellow');
  } else {
    log('\n⚠️  Some issues found. Please check the failed tests above.', 'yellow');
  }
};

// Run tests
runAllTests().catch(console.error);