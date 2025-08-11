import axios from 'axios';

export const testBackendConnection = async () => {
  try {
    const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';
    console.log('Testing connection to:', baseURL);
    
    const response = await axios.get(`${baseURL.replace('/api/v1', '')}/health`);
    console.log('Backend connection successful:', response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Backend connection failed:', error.message);
    return { 
      success: false, 
      error: error.code === 'ECONNREFUSED' 
        ? 'Backend server is not running on port 8000' 
        : error.message 
    };
  }
};