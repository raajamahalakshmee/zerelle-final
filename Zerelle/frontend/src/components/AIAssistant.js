import { AnimatePresence, motion } from 'framer-motion';
import {
    ChevronDown,
    ChevronUp,
    MessageCircle,
    Send,
    Sparkles,
    X,
    Brain,
    Lightbulb,
    TrendingUp
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../utils/AuthContext';
import { apiCall } from '../utils/api';

const AIAssistant = ({ userProfile, isOpen, onToggle }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { token } = useAuth();

  // Demo profile for testing when no user profile is available
  const demoProfile = {
    skinType: 'combination',
    skinTone: 'medium',
    faceShape: 'oval',
    piercings: ['nose', 'earlobe'],
    concerns: ['acne', 'aging'],
    age: 25,
    lifestyle: 'active',
    budget: 'moderate'
  };

  // Use demo profile if no user profile is provided
  const effectiveProfile = userProfile || demoProfile;

  // Initialize with welcome message and smart suggestions
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 1,
          type: 'bot',
          content: `Hi! I'm Zyra, your AI skincare and style assistant. I can help you with personalized recommendations based on your profile. What would you like to know?`,
          timestamp: new Date(),
          isAI: true
        }
      ]);
      
      // Generate smart suggestions based on user profile
      generateSmartSuggestions();
    }
  }, [effectiveProfile]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus();
    }
  }, [isOpen, isMinimized]);

  const generateSmartSuggestions = () => {
    const suggestions = [];
    
    if (effectiveProfile?.skinType) {
      suggestions.push({
        text: `What's the best routine for ${effectiveProfile.skinType} skin?`,
        icon: <TrendingUp className="h-4 w-4" />
      });
    }
    
    if (effectiveProfile?.concerns && effectiveProfile.concerns.length > 0) {
      suggestions.push({
        text: `How can I address ${effectiveProfile.concerns[0]}?`,
        icon: <Lightbulb className="h-4 w-4" />
      });
    }
    
    if (effectiveProfile?.faceShape) {
      suggestions.push({
        text: `What jewelry styles suit ${effectiveProfile.faceShape} face?`,
        icon: <Sparkles className="h-4 w-4" />
      });
    }
    
    if (effectiveProfile?.piercings && effectiveProfile.piercings.length > 0) {
      suggestions.push({
        text: `How should I care for my ${effectiveProfile.piercings[0]} piercing?`,
        icon: <Brain className="h-4 w-4" />
      });
    }
    
    // Add general suggestions
    suggestions.push(
      { text: "What products should I use?", icon: <Lightbulb className="h-4 w-4" /> },
      { text: "Create a personalized skincare routine", icon: <TrendingUp className="h-4 w-4" /> },
      { text: "Seasonal skincare tips", icon: <Brain className="h-4 w-4" /> }
    );
    
    setSuggestions(suggestions.slice(0, 6)); // Limit to 6 suggestions
  };

  const generateResponse = async (userMessage) => {
    setIsTyping(true);
    
    try {
      // Try to use AI API first
      if (token) {
        const response = await apiCall('/api/v1/ai/chat', 'POST', {
          message: userMessage,
          context: {
            userProfile: effectiveProfile,
            conversationHistory: messages.slice(-5) // Last 5 messages for context
          }
        });
        
        setIsConnected(true);
        return response.response;
      }
    } catch (error) {
      console.log('AI API not available, using fallback responses');
      setIsConnected(false);
    }
    
    // Fallback to rule-based responses
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    let response = '';
    const message = userMessage.toLowerCase();
    
    if (message.includes('skin') && message.includes('routine')) {
      response = generateRoutineAdvice();
    } else if (message.includes('product') || message.includes('recommend')) {
      response = generateProductRecommendations();
    } else if (message.includes('piercing') || message.includes('jewelry')) {
      response = generatePiercingAdvice();
    } else if (message.includes('face shape') || message.includes('accessories')) {
      response = generateStyleAdvice();
    } else if (message.includes('concern') || message.includes('problem')) {
      response = generateConcernAdvice();
    } else if (message.includes('hello') || message.includes('hi')) {
      response = `Hello! I'm here to help with your skincare and style journey. Based on your profile, I can see you have ${effectiveProfile?.skinType || 'combination'} skin. How can I assist you today?`;
    } else {
      response = "I'd be happy to help! I can provide advice on skincare routines, product recommendations, piercing care, style tips, and more. What specific area would you like to explore?";
    }

    setIsTyping(false);
    return response;
  };

  const generateRoutineAdvice = () => {
    const skinType = effectiveProfile?.skinType || 'combination';
    const concerns = effectiveProfile?.concerns || [];
    
    let advice = `Based on your ${skinType} skin type`;
    if (concerns.length > 0) {
      advice += ` and concerns (${concerns.join(', ')})`;
    }
    advice += `, here's my recommended routine:\n\n`;
    
    advice += `🌅 Morning:\n`;
    advice += `• Gentle cleanser\n`;
    advice += `• Vitamin C serum\n`;
    advice += `• Moisturizer with SPF\n\n`;
    
    advice += `🌙 Evening:\n`;
    advice += `• Double cleanse\n`;
    advice += `• Treatment serum\n`;
    advice += `• Night moisturizer\n\n`;
    
    advice += `Would you like me to suggest specific products for any of these steps?`;
    
    return advice;
  };

  const generateProductRecommendations = () => {
    const skinType = effectiveProfile?.skinType || 'combination';
    const concerns = effectiveProfile?.concerns || [];
    
    let recommendations = `Here are some product recommendations for your ${skinType} skin:\n\n`;
    
    if (concerns.includes('acne')) {
      recommendations += `🔥 For acne: Salicylic acid cleanser, niacinamide serum\n`;
    }
    if (concerns.includes('aging')) {
      recommendations += `⏰ For anti-aging: Retinol, peptides, vitamin C\n`;
    }
    if (concerns.includes('dryness')) {
      recommendations += `💧 For dryness: Hyaluronic acid, ceramides, rich moisturizer\n`;
    }
    if (concerns.includes('pigmentation')) {
      recommendations += `✨ For dark spots: Vitamin C, alpha arbutin, tranexamic acid\n`;
    }
    
    recommendations += `\nWould you like me to explain any of these ingredients or suggest specific brands?`;
    
    return recommendations;
  };

  const generatePiercingAdvice = () => {
    const piercings = effectiveProfile?.piercings || [];
    
    if (piercings.length === 0) {
      return `I don't see any piercings in your profile yet. Are you considering getting one? I can help you choose the best location and jewelry style based on your face shape and personal style!`;
    }
    
    let advice = `I see you have ${piercings.length} piercing(s). Here's some personalized advice:\n\n`;
    
    piercings.forEach(piercing => {
      advice += `📍 ${piercing}: Make sure to clean twice daily with saline solution and avoid touching with dirty hands.\n`;
    });
    
    advice += `\nFor jewelry recommendations, I'd suggest:\n`;
    advice += `• High-quality materials (titanium, gold, surgical steel)\n`;
    advice += `• Appropriate sizing for your anatomy\n`;
    advice += `• Styles that complement your face shape\n\n`;
    
    advice += `Need help with specific jewelry styles?`;
    
    return advice;
  };

  const generateStyleAdvice = () => {
    const faceShape = effectiveProfile?.faceShape || 'oval';
    
    const styleTips = {
      oval: "Your oval face shape is the most versatile! You can pull off almost any style of jewelry and accessories.",
      round: "For your round face, try angular or geometric jewelry to add definition. Long earrings work great!",
      square: "Your square face benefits from rounded or curved jewelry to soften angles. Hoops and circular designs are perfect.",
      heart: "With your heart-shaped face, try jewelry that balances your wider forehead. Chin-length earrings work beautifully.",
      diamond: "Your diamond face shape looks great with soft, rounded jewelry. Avoid sharp angles.",
      oblong: "For your oblong face, try jewelry that adds width. Studs and shorter earrings work well."
    };
    
    return `${styleTips[faceShape]}\n\nI'd also recommend:\n• Earrings that complement your skin tone\n• Necklaces that create visual balance\n• Accessories that match your personal style\n\nWould you like specific jewelry recommendations?`;
  };

  const generateConcernAdvice = () => {
    const concerns = effectiveProfile?.concerns || [];
    
    if (concerns.length === 0) {
      return "I don't see any specific concerns in your profile. Could you tell me what skin issues you're experiencing? I can help with acne, aging, dryness, pigmentation, and more!";
    }
    
    let advice = `I understand you're dealing with ${concerns.join(', ')}. Here's my advice:\n\n`;
    
    concerns.forEach(concern => {
      switch (concern) {
        case 'acne':
          advice += `🔥 For acne: Focus on gentle cleansing, avoid harsh scrubs, and consider benzoyl peroxide or salicylic acid.\n`;
          break;
        case 'aging':
          advice += `⏰ For aging: Start with retinol, use SPF daily, and consider peptides and antioxidants.\n`;
          break;
        case 'dryness':
          advice += `💧 For dryness: Use gentle cleansers, layer hydrating products, and seal with occlusives.\n`;
          break;
        case 'pigmentation':
          advice += `✨ For pigmentation: Use vitamin C in the morning, alpha arbutin, and always wear SPF.\n`;
          break;
        default:
          advice += `For ${concern}: Consider consulting with a dermatologist for personalized treatment.\n`;
      }
    });
    
    advice += `\nWould you like me to suggest specific products for these concerns?`;
    
    return advice;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    const response = await generateResponse(inputValue);
    
    const botMessage = {
      id: Date.now() + 1,
      type: 'bot',
      content: response,
      timestamp: new Date(),
      isAI: isConnected
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion.text);
    // Auto-send the suggestion
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-14 h-14 bg-zerelle-coffee text-white rounded-full shadow-lg flex items-center justify-center z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 w-96 bg-white rounded-lg shadow-xl border border-zerelle-tortilla z-50"
    >
      {/* Header */}
      <div className="bg-zerelle-coffee text-white p-4 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-zerelle-coffee" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold">Zyra AI</h3>
              {isConnected && (
                <div className="flex items-center space-x-1 text-xs bg-green-500 px-2 py-1 rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span>AI Connected</span>
                </div>
              )}
              {!userProfile && (
                <div className="flex items-center space-x-1 text-xs bg-blue-500 px-2 py-1 rounded-full">
                  <span>Demo Mode</span>
                </div>
              )}
            </div>
            <p className="text-xs opacity-80">Your personalized skincare & style assistant</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-white/20 rounded"
          >
            {isMinimized ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          <button
            onClick={onToggle}
            className="p-1 hover:bg-white/20 rounded"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Chat Body */}
      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: '500px' }}
            exit={{ height: 0 }}
            className="flex flex-col"
          >
            {/* Smart Suggestions */}
            {suggestions.length > 0 && (
              <div className="p-3 border-b border-zerelle-tortilla bg-zerelle-tortilla-light">
                <p className="text-xs text-zerelle-coffee mb-2 font-medium">💡 Smart Suggestions:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="flex items-center space-x-1 bg-white text-zerelle-coffee text-xs px-2 py-1 rounded-full border border-zerelle-tortilla hover:bg-zerelle-coffee hover:text-white transition-colors"
                    >
                      {suggestion.icon}
                      <span>{suggestion.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-80">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs p-3 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-zerelle-coffee text-white'
                        : 'bg-zerelle-tortilla-light text-zerelle-coffee'
                    }`}
                  >
                    <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                    <div className={`flex items-center justify-between text-xs mt-2 ${
                      message.type === 'user' ? 'text-white/70' : 'text-zerelle-coffee-light'
                    }`}>
                      <span>{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {message.isAI && (
                        <div className="flex items-center space-x-1">
                          <Brain className="h-3 w-3" />
                          <span>AI</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-zerelle-tortilla-light text-zerelle-coffee p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Brain className="h-4 w-4 animate-pulse" />
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-zerelle-coffee rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-zerelle-coffee rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-zerelle-coffee rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-zerelle-tortilla">
              <div className="flex space-x-2">
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask Zyra anything..."
                  className="flex-1 p-2 border border-zerelle-tortilla-dark rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-zerelle-coffee focus:border-transparent"
                  rows="1"
                  disabled={isTyping}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="px-3 py-2 bg-zerelle-coffee text-white rounded-lg hover:bg-zerelle-coffee-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AIAssistant;
