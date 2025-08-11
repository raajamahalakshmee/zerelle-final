// Lazy loading for better performance
const axios = await import('axios').then(m => m.default);

const API_BASE = 'http://localhost:5000/api';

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

// Test functions
const testHealthCheck = async () => {
  try {
    const response = await axios.get(`${API_BASE.replace('/api', '')}/api/health`);
    console.log('✅ Health check passed:', response.data);
    return true;
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
    return false;
  }
};

const testSignup = async () => {
  try {
    const response = await axios.post(`${API_BASE}/auth/signup`, testUser);
    console.log('✅ Signup test passed');
    return response.data.token;
  } catch (error) {
    console.log('❌ Signup test failed:', encodeURIComponent(String(error.response?.data?.message || error.message)));
    return null;
  }
};

const testLogin = async () => {
  try {
    const response = await axios.post(`${API_BASE}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ Login test passed');
    return response.data.token;
  } catch (error) {
    console.log('❌ Login test failed:', encodeURIComponent(error.response?.data?.message || error.message));
    return null;
  }
};

const testGetProfile = async (token) => {
  try {
    const _ = await axios.get(`${API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Get profile test passed');
    return true;
  } catch (error) {
    console.log('❌ Get profile test failed:', encodeURIComponent(String(error.response?.data?.message || error.message)));
    return false;
  }
};

const testGetProducts = async () => {
  try {
    const response = await axios.get(`${API_BASE}/products`);
    console.log('✅ Get products test passed:', response.data.products?.length || 0, 'products found');
    return true;
  } catch (error) {
    console.log('❌ Get products test failed:', error.response?.data?.message || error.message);
    return false;
  }
};

const testGetProductCategories = async () => {
  try {
    const _ = await axios.get(`${API_BASE}/products/categories/list`);
    console.log('✅ Get categories test passed');
    return true;
  } catch (error) {
    console.log('❌ Get categories test failed:', encodeURIComponent(String(error.response?.data?.message || error.message)));
    return false;
  }
};

const testSubmitQuiz = async (token) => {
  try {
    const _ = await axios.post(`${API_BASE}/quiz/submit`, testQuiz, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Submit quiz test passed');
    return true;
  } catch (error) {
    console.log('❌ Submit quiz test failed:', encodeURIComponent(String(error.response?.data?.message || error.message)));
    return false;
  }
};

const testSavePreferences = async (token) => {
  try {
    const _ = await axios.post(`${API_BASE}/preferences`, {
      skinType: 'combination',
      skinConcerns: ['acne'],
      skinSensitivity: 'moderate',
      climate: 'temperate',
      lifestyleFactors: ['stress'],
      goals: ['clear_acne']
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Save preferences test passed');
    return true;
  } catch (error) {
    console.log('❌ Save preferences test failed:', encodeURIComponent(String(error.response?.data?.message || error.message)));
    return false;
  }
};

const testGetPreferences = async (token) => {
  try {
    const _ = await axios.get(`${API_BASE}/preferences`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Get preferences test passed');
    return true;
  } catch (error) {
    console.log('❌ Get preferences test failed:', encodeURIComponent(String(error.response?.data?.message || error.message)));
    return false;
  }
};

// Main test runner
const runTests = async () => {
  console.log('🚀 Starting API endpoint tests...\n');

  // Test 1: Health check
  await testHealthCheck();

  // Test 2: Get products (public endpoint)
  await testGetProducts();

  // Test 3: Get categories (public endpoint)
  await testGetProductCategories();

  // Test 4: Authentication flow
  console.log('\n--- Authentication Tests ---');
  authToken = await testSignup();
  if (!authToken) {
    authToken = await testLogin();
  }

  if (authToken) {
    // Test 5: Get user profile
    await testGetProfile(authToken);

    // Test 6: Submit quiz
    console.log('\n--- Quiz & Preferences Tests ---');
    await testSubmitQuiz(authToken);

    // Test 7: Save preferences
    await testSavePreferences(authToken);

    // Test 8: Get preferences
    await testGetPreferences(authToken);
  }

  console.log('\n🎉 API endpoint tests completed!');
  console.log('\n📝 Next steps:');
  console.log('1. Start the frontend: cd frontend && npm start');
  console.log('2. Open http://localhost:3000 in your browser');
  console.log('3. Test the full application flow');
};

// Run tests
runTests().catch(console.error);
