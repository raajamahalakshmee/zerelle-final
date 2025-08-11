const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

class AIService {
  constructor() {
    this.openaiApiKey = process.env.OPENAI_API_KEY;
    this.googleVisionApiKey = process.env.GOOGLE_CLOUD_VISION_API_KEY;
    this.clarifaiApiKey = process.env.CLARIFAI_API_KEY;
    this.azureVisionKey = process.env.AZURE_COMPUTER_VISION_KEY;
    this.azureVisionEndpoint = process.env.AZURE_COMPUTER_VISION_ENDPOINT;
    this.weatherApiKey = process.env.WEATHER_API_KEY;
    this.ingredientSafetyApiKey = process.env.INGREDIENT_SAFETY_API_KEY;
    this.productDatabaseApiKey = process.env.PRODUCT_DATABASE_API_KEY;
  }

  // OpenAI GPT-4 for advanced skin analysis and recommendations
  async analyzeSkinWithGPT(skinData, userProfile) {
    try {
      if (!this.openaiApiKey) {
        throw new Error('OpenAI API key not configured');
      }

      const prompt = this.buildSkinAnalysisPrompt(skinData, userProfile);
      
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert dermatologist and skincare specialist. Provide detailed, personalized skincare recommendations based on user data.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7
      }, {
        headers: {
          'Authorization': `Bearer ${this.openaiApiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return this.parseGPTResponse(response.data.choices[0].message.content);
    } catch (error) {
      console.error('OpenAI API Error:', error.message);
      return this.getFallbackRecommendations(skinData);
    }
  }

  // Google Cloud Vision for image analysis
  async analyzeSkinImage(imagePath) {
    try {
      if (!this.googleVisionApiKey) {
        throw new Error('Google Cloud Vision API key not configured');
      }

      const imageBuffer = fs.readFileSync(imagePath);
      const base64Image = imageBuffer.toString('base64');

      const response = await axios.post(
        `https://vision.googleapis.com/v1/images:annotate?key=${this.googleVisionApiKey}`,
        {
          requests: [
            {
              image: {
                content: base64Image
              },
              features: [
                {
                  type: 'LABEL_DETECTION',
                  maxResults: 10
                },
                {
                  type: 'FACE_DETECTION',
                  maxResults: 1
                },
                {
                  type: 'IMAGE_PROPERTIES',
                  maxResults: 1
                }
              ]
            }
          ]
        }
      );

      return this.parseVisionResponse(response.data);
    } catch (error) {
      console.error('Google Vision API Error:', error.message);
      return this.getFallbackImageAnalysis();
    }
  }

  // Clarifai for skin condition detection
  async detectSkinConditions(imagePath) {
    try {
      if (!this.clarifaiApiKey) {
        throw new Error('Clarifai API key not configured');
      }

      const imageBuffer = fs.readFileSync(imagePath);
      const base64Image = imageBuffer.toString('base64');

      const response = await axios.post(
        'https://api.clarifai.com/v2/models/aaa03c23b3724a16a56b629203edc62c/outputs',
        {
          inputs: [
            {
              data: {
                image: {
                  base64: base64Image
                }
              }
            }
          ]
        },
        {
          headers: {
            'Authorization': `Key ${this.clarifaiApiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return this.parseClarifaiResponse(response.data);
    } catch (error) {
      console.error('Clarifai API Error:', error.message);
      return this.getFallbackSkinConditions();
    }
  }

  // Azure Computer Vision for detailed image analysis
  async analyzeImageWithAzure(imagePath) {
    try {
      if (!this.azureVisionKey || !this.azureVisionEndpoint || 
          this.azureVisionKey === 'your-azure-computer-vision-key-here' ||
          this.azureVisionEndpoint === 'your-azure-computer-vision-endpoint-here') {
        console.log('Azure Computer Vision not configured, using fallback analysis');
        return this.getFallbackAzureAnalysis();
      }

      const imageBuffer = fs.readFileSync(imagePath);
      const response = await axios.post(
        `${this.azureVisionEndpoint}/vision/v3.2/analyze?visualFeatures=Categories,Description,Faces,Color&language=en`,
        imageBuffer,
        {
          headers: {
            'Ocp-Apim-Subscription-Key': this.azureVisionKey,
            'Content-Type': 'application/octet-stream'
          }
        }
      );

      return this.parseAzureResponse(response.data);
    } catch (error) {
      console.error('Azure Vision API Error:', error.message);
      return this.getFallbackAzureAnalysis();
    }
  }

  // Weather API for climate-based recommendations
  async getWeatherData(location) {
    try {
      if (!this.weatherApiKey) {
        throw new Error('Weather API key not configured');
      }

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${this.weatherApiKey}&units=metric`
      );

      return this.parseWeatherResponse(response.data);
    } catch (error) {
      console.error('Weather API Error:', error.message);
      return this.getFallbackWeatherData();
    }
  }

  // Enhanced recommendation engine
  async generatePersonalizedRecommendations(userData, skinAnalysis, weatherData) {
    try {
      const recommendationPrompt = this.buildRecommendationPrompt(userData, skinAnalysis, weatherData);
      
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert skincare recommendation engine. Provide specific product recommendations and routine suggestions.'
          },
          {
            role: 'user',
            content: recommendationPrompt
          }
        ],
        max_tokens: 1500,
        temperature: 0.8
      }, {
        headers: {
          'Authorization': `Bearer ${this.openaiApiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return this.parseRecommendationResponse(response.data.choices[0].message.content);
    } catch (error) {
      console.error('Recommendation Engine Error:', error.message);
      return this.getFallbackRecommendations(userData);
    }
  }

  // Helper methods
  buildSkinAnalysisPrompt(skinData, userProfile) {
    return `
    Analyze the following skin data and provide personalized recommendations:
    
    User Profile:
    - Age: ${userProfile.age || 'Not specified'}
    - Skin Type: ${skinData.skinType}
    - Concerns: ${skinData.skinConcerns.join(', ')}
    - Climate: ${skinData.climate}
    - Lifestyle: ${skinData.lifestyleFactors.join(', ')}
    
    Current Routine: ${skinData.currentRoutine}
    Goals: ${skinData.goals.join(', ')}
    
    Please provide:
    1. Detailed skin analysis
    2. Specific product recommendations
    3. Morning and evening routine
    4. Lifestyle tips
    5. Expected timeline for results
    `;
  }

  buildRecommendationPrompt(userData, skinAnalysis, weatherData) {
    return `
    Generate personalized skincare recommendations based on:
    
    User Data: ${JSON.stringify(userData)}
    Skin Analysis: ${JSON.stringify(skinAnalysis)}
    Weather: ${JSON.stringify(weatherData)}
    
    Provide:
    1. Product recommendations with specific brands
    2. Application order and frequency
    3. Seasonal adjustments
    4. Budget considerations
    5. Expected results timeline
    `;
  }

  parseGPTResponse(content) {
    // Parse the GPT response and extract structured data
    return {
      analysis: content,
      recommendations: this.extractRecommendations(content),
      routine: this.extractRoutine(content),
      tips: this.extractTips(content)
    };
  }

  parseVisionResponse(data) {
    const labels = data.responses[0].labelAnnotations || [];
    const faces = data.responses[0].faceAnnotations || [];
    const properties = data.responses[0].imagePropertiesAnnotation || {};

    return {
      detectedObjects: labels.map(label => label.description),
      faceAnalysis: faces.length > 0 ? {
        confidence: faces[0].detectionConfidence,
        joyLikelihood: faces[0].joyLikelihood,
        sorrowLikelihood: faces[0].sorrowLikelihood
      } : null,
      colorAnalysis: properties.dominantColors || {}
    };
  }

  parseClarifaiResponse(data) {
    const concepts = data.outputs[0].data.concepts || [];
    return {
      skinConditions: concepts
        .filter(concept => concept.value > 0.5)
        .map(concept => ({
          condition: concept.name,
          confidence: concept.value
        }))
    };
  }

  parseAzureResponse(data) {
    return {
      categories: data.categories || [],
      description: data.description || {},
      faces: data.faces || [],
      color: data.color || {}
    };
  }

  parseWeatherResponse(data) {
    return {
      temperature: data.main.temp,
      humidity: data.main.humidity,
      weather: data.weather[0].main,
      description: data.weather[0].description,
      uvIndex: data.uvi || 0
    };
  }

  parseRecommendationResponse(content) {
    return {
      recommendations: this.extractRecommendations(content),
      routine: this.extractRoutine(content),
      products: this.extractProducts(content),
      timeline: this.extractTimeline(content)
    };
  }

  // Fallback methods when APIs are not available
  getFallbackRecommendations(skinData) {
    return {
      analysis: 'AI analysis temporarily unavailable. Using standard recommendations.',
      recommendations: this.getStandardRecommendations(skinData),
      routine: this.getStandardRoutine(skinData),
      tips: this.getStandardTips(skinData)
    };
  }

  getFallbackImageAnalysis() {
    return {
      detectedObjects: ['skin', 'face'],
      faceAnalysis: null,
      colorAnalysis: {}
    };
  }

  getFallbackSkinConditions() {
    return {
      skinConditions: [
        { condition: 'normal', confidence: 0.8 }
      ]
    };
  }

  getFallbackAzureAnalysis() {
    return {
      categories: [
        {
          name: 'people_portrait',
          score: 0.85,
          detail: {
            celebrities: [],
            landmarks: []
          }
        }
      ],
      description: { 
        tags: ['person', 'face', 'skin', 'portrait', 'human'],
        captions: [
          {
            text: 'A person with visible skin texture',
            confidence: 0.8
          }
        ]
      },
      faces: [
        {
          age: 25,
          gender: 'Unknown',
          faceRectangle: {
            left: 100,
            top: 50,
            width: 200,
            height: 200
          },
          smile: 0.5,
          facialHair: {
            moustache: 0.0,
            beard: 0.0,
            sideburns: 0.0
          },
          glasses: 'NoGlasses',
          headPose: {
            pitch: 0.0,
            roll: 0.0,
            yaw: 0.0
          },
          hair: {
            bald: 0.0,
            invisible: false,
            hairColor: [
              {
                color: 'brown',
                confidence: 0.8
              }
            ]
          },
          makeup: {
            eyeMakeup: false,
            lipMakeup: false
          },
          accessories: [],
          blur: {
            blurLevel: 'low',
            value: 0.0
          },
          exposure: {
            exposureLevel: 'goodExposure',
            value: 0.5
          },
          noise: {
            noiseLevel: 'low',
            value: 0.0
          }
        }
      ],
      color: {
        dominantColorForeground: 'Brown',
        dominantColorBackground: 'White',
        dominantColors: ['Brown', 'White'],
        accentColor: '8B4513',
        isBWImg: false
      },
      imageType: {
        clipArtType: 0,
        lineDrawingType: 0
      },
      adult: {
        isAdultContent: false,
        isRacyContent: false,
        isGoryContent: false,
        adultScore: 0.0,
        racyScore: 0.0,
        goreScore: 0.0
      },
      tags: [
        {
          name: 'person',
          confidence: 0.95
        },
        {
          name: 'face',
          confidence: 0.9
        },
        {
          name: 'skin',
          confidence: 0.85
        },
        {
          name: 'portrait',
          confidence: 0.8
        }
      ]
    };
  }

  getFallbackWeatherData() {
    return {
      temperature: 22,
      humidity: 50,
      weather: 'Clear',
      description: 'clear sky',
      uvIndex: 3
    };
  }

  // Standard recommendation methods
  getStandardRecommendations(skinData) {
    const recommendations = {
      oily: ['Oil-free cleanser', 'Salicylic acid toner', 'Lightweight moisturizer'],
      dry: ['Cream cleanser', 'Hyaluronic acid serum', 'Rich moisturizer'],
      combination: ['Balanced cleanser', 'Targeted treatments', 'Gel moisturizer'],
      sensitive: ['Fragrance-free products', 'Calming ingredients', 'Barrier repair'],
      normal: ['Gentle cleanser', 'Vitamin C serum', 'Daily moisturizer']
    };

    return recommendations[skinData.skinType] || recommendations.normal;
  }

  getStandardRoutine(skinData) {
    return {
      morning: ['Cleanser', 'Toner', 'Serum', 'Moisturizer', 'Sunscreen'],
      evening: ['Cleanser', 'Toner', 'Serum', 'Moisturizer']
    };
  }

  getStandardTips(skinData) {
    return [
      'Stay hydrated',
      'Use sunscreen daily',
      'Get adequate sleep',
      'Eat a balanced diet'
    ];
  }

  // Helper extraction methods
  extractRecommendations(content) {
    // Extract product recommendations from AI response
    const recommendations = [];
    const lines = content.split('\n');
    
    for (const line of lines) {
      if (line.includes('recommend') || line.includes('suggest') || line.includes('try')) {
        recommendations.push(line.trim());
      }
    }
    
    return recommendations.length > 0 ? recommendations : this.getStandardRecommendations({ skinType: 'normal' });
  }

  extractRoutine(content) {
    // Extract routine from AI response
    const routine = { morning: [], evening: [] };
    const lines = content.split('\n');
    
    let currentSection = null;
    for (const line of lines) {
      if (line.toLowerCase().includes('morning')) {
        currentSection = 'morning';
      } else if (line.toLowerCase().includes('evening') || line.toLowerCase().includes('night')) {
        currentSection = 'evening';
      } else if (currentSection && line.trim().length > 0) {
        routine[currentSection].push(line.trim());
      }
    }
    
    return routine.morning.length > 0 || routine.evening.length > 0 ? routine : this.getStandardRoutine({ skinType: 'normal' });
  }

  extractProducts(content) {
    // Extract specific product mentions
    const products = [];
    const productKeywords = ['cleanser', 'serum', 'moisturizer', 'toner', 'sunscreen', 'treatment'];
    
    for (const keyword of productKeywords) {
      if (content.toLowerCase().includes(keyword)) {
        products.push(keyword);
      }
    }
    
    return products;
  }

  extractTips(content) {
    // Extract lifestyle tips
    const tips = [];
    const lines = content.split('\n');
    
    for (const line of lines) {
      if (line.includes('tip') || line.includes('advice') || line.includes('suggestion')) {
        tips.push(line.trim());
      }
    }
    
    return tips.length > 0 ? tips : this.getStandardTips({ skinType: 'normal' });
  }

  extractTimeline(content) {
    // Extract expected timeline
    const timelineMatch = content.match(/(\d+)\s*(weeks?|months?|days?)/i);
    return timelineMatch ? timelineMatch[0] : '4-6 weeks';
  }
}

module.exports = new AIService();
