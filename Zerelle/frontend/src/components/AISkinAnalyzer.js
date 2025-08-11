import { motion } from 'framer-motion';
import {
    AlertCircle,
    Brain,
    Camera,
    Download,
    Eye,
    Heart,
    Loader2,
    Share2,
    ShoppingCart,
    Star,
    Upload,
    Zap,
    Info,
    MapPin,
    Sun,
    Cloud,
    CloudRain
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../utils/AuthContext';
import { aiAPI } from '../utils/api';

const AISkinAnalyzer = () => {
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState('New York');
  const [analysisType, setAnalysisType] = useState('comprehensive');
  const [concernType, setConcernType] = useState('general');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [displayLocation, setDisplayLocation] = useState('');
  const fileInputRef = useRef(null);

  // INR formatting
  const USD_TO_INR = 83;
  const formatINR = (usd) => {
    const price = typeof usd === 'number' ? usd : parseFloat(usd || 0);
    const inr = price * USD_TO_INR;
    try {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(inr);
    } catch (_) {
      return `₹${Math.round(inr).toLocaleString('en-IN')}`;
    }
  };

  // Auto-detect location (best effort)
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          const coords = `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;
          setLocation(coords);
          // Try reverse geocoding for display
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`);
            const data = await res.json();
            const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state || '';
            const country = (data.address?.country_code || '').toUpperCase();
            setDisplayLocation(city ? `${city}, ${country}` : coords);
          } catch (_) {
            setDisplayLocation(coords);
          }
        },
        () => {
          // Ignore errors; keep default
        }
      );
    }
  }, []);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Predefined skin concerns for better detection
  const skinConcerns = [
    { id: 'allergy', name: 'Allergy Reaction', icon: AlertCircle, color: 'text-red-500' },
    { id: 'dark_circles', name: 'Under-eye Dark Circles', icon: Eye, color: 'text-purple-500' },
    { id: 'acne', name: 'Acne & Breakouts', icon: Zap, color: 'text-orange-500' },
    { id: 'wrinkles', name: 'Fine Lines & Wrinkles', icon: Heart, color: 'text-pink-500' },
    { id: 'hyperpigmentation', name: 'Hyperpigmentation', icon: Star, color: 'text-yellow-500' },
    { id: 'dryness', name: 'Dry Skin', icon: AlertCircle, color: 'text-blue-500' },
    { id: 'redness', name: 'Redness & Irritation', icon: Heart, color: 'text-red-400' },
    { id: 'pores', name: 'Large Pores', icon: Eye, color: 'text-gray-500' }
  ];

  // Mock product database with real-like products
  const productDatabase = {
    allergy: [
      {
        id: 'allergy_1',
        name: 'La Roche-Posay Toleriane Double Repair Face Moisturizer',
        brand: 'La Roche-Posay',
        price: 19.99,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=150&h=150&fit=crop',
        description: 'Gentle moisturizer for sensitive and allergy-prone skin',
        purchaseLink: 'https://www.amazon.com/La-Roche-Posay-Toleriane-Moisturizer/dp/B01N5IB20Q',
        ingredients: ['Ceramide', 'Niacinamide', 'Glycerin'],
        suitableFor: ['Sensitive', 'Allergy-prone', 'Dry']
      },
      {
        id: 'allergy_2',
        name: 'CeraVe Moisturizing Cream',
        brand: 'CeraVe',
        price: 16.99,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop',
        description: 'Fragrance-free cream with ceramides for sensitive skin',
        purchaseLink: 'https://www.amazon.com/CeraVe-Moisturizing-Cream-Daily-Moisturizer/dp/B00TTD9BRC',
        ingredients: ['Ceramides', 'Hyaluronic Acid', 'Glycerin'],
        suitableFor: ['Sensitive', 'Allergy-prone', 'All skin types']
      }
    ],
    dark_circles: [
      {
        id: 'dark_circles_1',
        name: 'The Ordinary Caffeine Solution 5% + EGCG',
        brand: 'The Ordinary',
        price: 8.90,
        rating: 4.4,
        image: 'https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=150&h=150&fit=crop',
        description: 'Targeted treatment for under-eye dark circles',
        purchaseLink: 'https://www.amazon.com/Ordinary-Caffeine-Solution-EGCG-30ml/dp/B06VSXK6SX',
        ingredients: ['Caffeine', 'EGCG', 'Hyaluronic Acid'],
        suitableFor: ['All skin types', 'Dark circles', 'Puffiness']
      },
      {
        id: 'dark_circles_2',
        name: 'Ole Henriksen Banana Bright Eye Crème',
        brand: 'Ole Henriksen',
        price: 38.00,
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=150&h=150&fit=crop',
        description: 'Brightening eye cream with vitamin C',
        purchaseLink: 'https://www.sephora.com/product/banana-bright-eye-creme-P427420',
        ingredients: ['Vitamin C', 'Hyaluronic Acid', 'Banana Powder'],
        suitableFor: ['Dark circles', 'Brightening', 'Anti-aging']
      }
    ],
    acne: [
      {
        id: 'acne_1',
        name: 'Paula\'s Choice 2% BHA Liquid Exfoliant',
        brand: 'Paula\'s Choice',
        price: 32.00,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=150&h=150&fit=crop',
        description: 'Gentle exfoliant for acne-prone skin',
        purchaseLink: 'https://www.amazon.com/Paulas-Choice-SKIN-PERFECTING-Exfoliant/dp/B00949CTQQ',
        ingredients: ['Salicylic Acid', 'Green Tea', 'Betaine Salicylate'],
        suitableFor: ['Acne-prone', 'Oily', 'Combination']
      },
      {
        id: 'acne_2',
        name: 'CeraVe Acne Foaming Cream Cleanser',
        brand: 'CeraVe',
        price: 14.99,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=150&h=150&fit=crop',
        description: 'Foaming cleanser with benzoyl peroxide',
        purchaseLink: 'https://www.amazon.com/CeraVe-Acne-Foaming-Cream-Cleanser/dp/B07ZPKBL9V',
        ingredients: ['Benzoyl Peroxide', 'Ceramides', 'Niacinamide'],
        suitableFor: ['Acne-prone', 'Oily', 'Combination']
      }
    ],
    wrinkles: [
      {
        id: 'wrinkles_1',
        name: 'The Ordinary Retinol 0.5% in Squalane',
        brand: 'The Ordinary',
        price: 6.80,
        rating: 4.3,
        image: 'https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=150&h=150&fit=crop',
        description: 'Anti-aging retinol treatment',
        purchaseLink: 'https://www.amazon.com/Ordinary-Retinol-Squalane-30ml/dp/B06VSXK6SX',
        ingredients: ['Retinol', 'Squalane'],
        suitableFor: ['Anti-aging', 'Fine lines', 'Wrinkles']
      },
      {
        id: 'wrinkles_2',
        name: 'Neutrogena Rapid Wrinkle Repair Retinol Cream',
        brand: 'Neutrogena',
        price: 24.99,
        rating: 4.4,
        image: 'https://images.unsplash.com/photo-1570194065650-1ed1aca133be?w=150&h=150&fit=crop',
        description: 'Fast-acting retinol cream for wrinkles',
        purchaseLink: 'https://www.amazon.com/Neutrogena-Rapid-Wrinkle-Repair-Cream/dp/B001E96KXE',
        ingredients: ['Retinol', 'Hyaluronic Acid', 'Vitamin C'],
        suitableFor: ['Anti-aging', 'Fine lines', 'Wrinkles']
      }
    ]
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Please upload an image smaller than 5MB.');
        return;
      }
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
      setError(null);
    } else {
      setError('Please select a valid image file.');
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      
      canvas.toBlob((blob) => {
        const file = new File([blob], 'captured-image.jpg', { type: 'image/jpeg' });
        setSelectedImage(file);
        setImagePreview(URL.createObjectURL(blob));
        setError(null);
        stopCamera();
      }, 'image/jpeg');
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.muted = true;
        try { await videoRef.current.play(); } catch (_) {}
      }
      setIsCameraActive(true);
      setSelectedImage(null);
      setImagePreview(null);
      setZoomLevel(1);
    } catch (err) {
      setError('Unable to access camera. Please upload an image instead.');
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream && typeof stream.getTracks === 'function') {
      stream.getTracks().forEach((t) => t.stop());
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const analyzeSkin = async () => {
    if (!selectedImage) {
      setError('Please select or capture an image first.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedImage);
      formData.append('location', location);
      formData.append('analysis_type', analysisType);
      formData.append('concern_type', concernType);

      const response = await aiAPI.analyzeSkin(formData);
      
      // Enhance the analysis with product recommendations
      const enhancedResult = {
        ...response.data,
        detectedConcerns: detectSkinConcerns(response.data),
        productRecommendations: getProductRecommendations(response.data)
      };
      
      setAnalysisResult(enhancedResult);
      toast.success('Skin analysis completed!');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze skin image');
      toast.error('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const detectSkinConcerns = (analysisData) => {
    // Mock concern detection based on analysis
    const concerns = [];
    
    if (analysisData.analysis?.skin_conditions) {
      analysisData.analysis.skin_conditions.forEach(condition => {
        const concern = skinConcerns.find(c => c.id === condition.condition);
        if (concern) {
          concerns.push({
            ...concern,
            confidence: condition.confidence,
            description: condition.description
          });
        }
      });
    }

    // If no specific concerns detected, suggest general ones
    if (concerns.length === 0) {
      concerns.push({
        id: 'general',
        name: 'General Skin Health',
        icon: Heart,
        color: 'text-green-500',
        confidence: 0.8,
        description: 'Maintaining overall skin health'
      });
    }

    return concerns;
  };

  const getProductRecommendations = (analysisData) => {
    const recommendations = [];
    const detectedConcerns = detectSkinConcerns(analysisData);

    detectedConcerns.forEach(concern => {
      const products = productDatabase[concern.id] || productDatabase['allergy'];
      if (products) {
        recommendations.push({
          concern: concern,
          products: products.slice(0, 2) // Get top 2 products
        });
      }
    });

    return recommendations;
  };

  const downloadResults = () => {
    if (!analysisResult) return;
    
    const dataStr = JSON.stringify(analysisResult, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'skin-analysis-results.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const shareResults = () => {
    if (navigator.share && analysisResult) {
      navigator.share({
        title: 'My Skin Analysis Results',
        text: `Skin Analysis Results: ${analysisResult.detectedConcerns?.length || 0} concerns detected`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const openPurchaseLink = (link) => {
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen gradient-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-coffee rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-brand-coffee mb-2">
              AI Skin Concern Analyzer
            </h1>
            <p className="text-brand-coffee-light">
              Upload or capture an image to detect skin concerns and get personalized product recommendations
            </p>
          </div>

          {/* Image Upload Section */}
          <div className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Upload Area */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-brand-coffee mb-2">
                  Upload Image
                </h3>
                <div className="text-sm text-brand-coffee-light mb-2">
                  For best results: use natural lighting, face camera directly, and ensure your face fills most of the frame at a clear resolution.
                </div>
                
                {/* File Upload */}
                <div className="border-2 border-dashed border-brand-coffee-light rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-brand-coffee-light mx-auto mb-4" />
                  <p className="text-brand-coffee-light mb-4">
                    Drag and drop an image here, or click to browse
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="btn-primary"
                  >
                    Choose Image
                  </button>
                </div>

                {/* Camera Capture */}
                <div className="border-2 border-dashed border-brand-coffee-light rounded-lg p-6 text-center">
                  <Camera className="h-12 w-12 text-brand-coffee-light mx-auto mb-4" />
                  <p className="text-brand-coffee-light mb-4">
                    Or capture an image with your camera
                  </p>
                  <button
                    onClick={startCamera}
                    className="btn-secondary"
                  >
                    Start Camera
                  </button>
                </div>

                {/* Camera Preview */}
                <div className="relative">
                  {/* Face guidance overlay */}
                  {isCameraActive && !imagePreview && (
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
                      <div className="w-56 h-56 rounded-full border-2 border-green-400/70 shadow-[0_0_0_9999px_rgba(0,0,0,0.25)]"></div>
                    </div>
                  )}
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className={`w-full rounded-lg ${isCameraActive && !imagePreview ? '' : 'hidden'}`}
                  />
                  <canvas
                    ref={canvasRef}
                    className="w-full rounded-lg hidden"
                  />
                  {isCameraActive && !imagePreview && (
                    <button
                      onClick={captureImage}
                      className="btn-primary absolute bottom-4 left-1/2 transform -translate-x-1/2"
                    >
                      Capture
                    </button>
                  )}
                </div>
              </div>

              {/* Image Preview */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-brand-coffee mb-4">
                  Image Preview
                </h3>
                
                {imagePreview ? (
                  <div className="space-y-3">
                    <div className="relative overflow-hidden rounded-lg shadow-lg">
                      <img
                        src={imagePreview}
                        alt="Selected"
                        className="w-full"
                        style={{ transform: `scale(${zoomLevel}) rotate(${rotationDeg}deg)`, transformOrigin: 'center center', transition: 'transform 0.2s ease' }}
                      />
                      <button
                        onClick={() => {
                          setSelectedImage(null);
                          setImagePreview(null);
                          setZoomLevel(1);
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        title="Remove"
                      >
                        ×
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-brand-coffee-light">Zoom</span>
                          <input aria-label="Zoom" type="range" min="1" max="2" step="0.01" value={zoomLevel} onChange={(e) => setZoomLevel(parseFloat(e.target.value))} />
                        </div>
                        <button
                          onClick={() => setRotationDeg((r) => (r + 90) % 360)}
                          className="btn-secondary"
                          aria-label="Rotate image"
                        >
                          Rotate
                        </button>
                      </div>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="btn-secondary"
                        aria-label="Retake photo"
                      >
                        Retake Photo
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-brand-coffee-light rounded-lg p-12 text-center">
                    <Upload className="h-16 w-16 text-brand-coffee-light mx-auto mb-4" />
                    <p className="text-brand-coffee-light">
                      No image selected
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Consent / Privacy */}
          <div className="mb-6">
            <label className="flex items-start space-x-2">
              <input type="checkbox" checked={consentChecked} onChange={(e) => setConsentChecked(e.target.checked)} className="mt-1" aria-label="Consent to image processing" />
              <span className="text-sm text-brand-coffee">
                I consent to processing this image for skin analysis. Images are processed securely and not used for medical diagnosis.
                <a href="/privacy" className="text-brand-coffee-light underline ml-1">Learn more</a>
              </span>
            </label>
          </div>

          {/* Analysis Settings */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-brand-coffee mb-4">
              Analysis Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-coffee mb-2">
                    Location
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={displayLocation || location}
                      onChange={(e) => { setDisplayLocation(e.target.value); setLocation(e.target.value); }}
                      className="w-full px-3 py-2 border border-brand-coffee-light rounded-lg focus:ring-2 focus:ring-brand-coffee focus:border-transparent"
                      placeholder="Enter your city"
                      aria-label="Location"
                    />
                    <MapPin className="h-4 w-4 text-brand-coffee-light absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-coffee mb-2">
                    Analysis Type <Info className="inline h-4 w-4 text-brand-coffee-light" title="Select how detailed you want the analysis to be." />
                  </label>
                  <select
                    value={analysisType}
                    onChange={(e) => setAnalysisType(e.target.value)}
                    className="w-full px-3 py-2 border border-brand-coffee-light rounded-lg focus:ring-2 focus:ring-brand-coffee focus:border-transparent"
                  >
                    <option value="comprehensive">Comprehensive</option>
                    <option value="basic">Basic</option>
                    <option value="detailed">Detailed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-coffee mb-2">
                    Primary Concern <Info className="inline h-4 w-4 text-brand-coffee-light" title="Choose the main skin concern you want to focus on." />
                  </label>
                  <select
                    value={concernType}
                    onChange={(e) => setConcernType(e.target.value)}
                    className="w-full px-3 py-2 border border-brand-coffee-light rounded-lg focus:ring-2 focus:ring-brand-coffee focus:border-transparent"
                  >
                    <option value="general">General Analysis</option>
                    <option value="allergy">Allergy Reaction</option>
                    <option value="dark_circles">Dark Circles</option>
                    <option value="acne">Acne & Breakouts</option>
                    <option value="wrinkles">Fine Lines & Wrinkles</option>
                    <option value="hyperpigmentation">Hyperpigmentation</option>
                    <option value="dryness">Dry Skin</option>
                    <option value="redness">Redness & Irritation</option>
                  </select>
                </div>
              </div>
          </div>

          {/* Error Display */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
            >
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                <span className="text-red-700">{error}</span>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={analyzeSkin}
              disabled={!selectedImage || isAnalyzing || !consentChecked}
              className="btn-primary flex items-center justify-center"
              title={!selectedImage ? 'Please capture or upload an image' : (!consentChecked ? 'Please provide consent' : 'Analyze')}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="h-4 w-4 mr-2" />
                  Analyze my skin
                </>
              )}
            </button>
            
            {analysisResult && (
              <div className="flex gap-2">
                <button
                  onClick={downloadResults}
                  className="btn-secondary flex items-center"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </button>
                <button
                  onClick={shareResults}
                  className="btn-secondary flex items-center"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </button>
              </div>
            )}
          </div>

          {/* Analysis Results */}
          {isAnalyzing && (
            <div className="mb-4 p-3 bg-brand-coffee/5 border border-brand-coffee/20 rounded text-brand-coffee flex items-center">
              <Loader2 className="h-4 w-4 animate-spin mr-2" /> Analyzing your image...
            </div>
          )}
          {analysisResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Detected Concerns */}
              <div>
                <h3 className="text-2xl font-semibold text-brand-coffee mb-6">
                  Detected Skin Concerns
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {analysisResult.detectedConcerns?.map((concern, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-brand-coffee-light/10 rounded-lg border border-brand-coffee-light/20"
                    >
                      <div className="flex items-center mb-3">
                        <concern.icon className={`h-6 w-6 ${concern.color} mr-2`} />
                        <h4 className="font-semibold text-brand-coffee">{concern.name}</h4>
                      </div>
                      <div className="flex items-center mb-2">
                        <svg width="44" height="44" viewBox="0 0 36 36" className="mr-3">
                          <circle cx="18" cy="18" r="16" fill="none" stroke="#eee" strokeWidth="4" />
                          <circle cx="18" cy="18" r="16" fill="none" stroke="#6F4E37" strokeWidth="4" strokeLinecap="round"
                            strokeDasharray={`${Math.round(concern.confidence * 100)}, 100`} transform="rotate(-90 18 18)" />
                        </svg>
                        <span className="text-sm text-brand-coffee-light">{(concern.confidence * 100).toFixed(0)}%</span>
                      </div>
                      <p className="text-sm text-brand-coffee-light">
                        Possible causes: lifestyle, genetics, and environment. Quick tip: keep a consistent routine and avoid harsh products.
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Medical disclaimer */}
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded text-sm text-brand-coffee">
                Note: This is an AI-powered tool and not a medical diagnosis. For clinical concerns, consult a dermatologist.
              </div>

              {/* Product Recommendations */}
              <div>
                <h3 className="text-2xl font-semibold text-brand-coffee mb-6">
                  Recommended Products
                </h3>
                <div className="space-y-6">
                  {analysisResult.productRecommendations?.map((recommendation, index) => (
                    <div key={index} className="bg-brand-coffee-light/5 rounded-lg p-6">
                      <div className="flex items-center mb-4">
                        <recommendation.concern.icon className={`h-6 w-6 ${recommendation.concern.color} mr-2`} />
                        <h4 className="text-xl font-semibold text-brand-coffee">
                          {recommendation.concern.name}
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {recommendation.products?.map((product, productIndex) => (
                          <motion.div
                            key={productIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: productIndex * 0.1 }}
                            className="bg-white rounded-lg p-4 shadow-md border border-brand-coffee-light/20 group"
                          >
                            <div className="flex items-start space-x-4">
                              <img
                                src={product.image || 'https://via.placeholder.com/150'}
                                alt={product.name}
                                className="w-16 h-16 rounded-lg object-cover"
                                onError={(e) => { e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'150\' height=\'150\'><rect fill=\'%23F4E2D8\' width=\'100%\' height=\'100%\'/><text x=\'50%\' y=\'50%\' dominant-baseline=\'middle\' text-anchor=\'middle\' fill=\'%236F4E37\' font-size=\'12\'>No image</text></svg>'; }}
                                loading="lazy"
                              />
                              <div className="flex-1">
                                <h5 className="font-semibold text-brand-coffee mb-1">
                                  {product.name}
                                </h5>
                                <p className="text-sm text-brand-coffee-light mb-2">
                                  {product.brand}
                                </p>
                                <p className="text-sm text-brand-coffee mb-3">
                                  {product.description}
                                </p>
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                      <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                                    ))}
                                    <span className="text-sm text-brand-coffee ml-1">{product.rating}</span>
                                  </div>
                                  <span className="font-semibold text-brand-coffee">
                                    {formatINR(product.price)}
                                  </span>
                                </div>
                                <div className="hidden group-hover:block text-xs text-brand-coffee-light mb-2">
                                  Ingredients: {(product.ingredients || []).join(', ')}<br/>
                                  Suitable for: {(product.suitableFor || []).join(', ')}
                                </div>
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => toast.success('Added to cart')}
                                    className="flex-1 btn-secondary flex items-center justify-center"
                                  >
                                    <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
                                  </button>
                                  <button
                                    onClick={() => openPurchaseLink(product.purchaseLink)}
                                    className="flex-1 btn-primary flex items-center justify-center"
                                  >
                                    Buy Now
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weather Considerations */}
              {analysisResult.weather && (
                <div>
                  <h4 className="text-lg font-semibold text-brand-coffee mb-3">
                    Weather Considerations
                  </h4>
                  <div className="p-4 bg-brand-coffee-light/10 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {(() => {
                        const desc = (analysisResult.weather.description || '').toLowerCase();
                        if (desc.includes('rain')) return <CloudRain className="h-5 w-5 text-blue-500" />;
                        if (desc.includes('cloud')) return <Cloud className="h-5 w-5 text-gray-500" />;
                        return <Sun className="h-5 w-5 text-yellow-500" />;
                      })()}
                      <p className="text-brand-coffee">
                        {analysisResult.weather.location} • {analysisResult.weather.description} • {analysisResult.weather.temperature}°C • {analysisResult.weather.humidity}% RH
                      </p>
                    </div>
                    <div className="text-sm text-brand-coffee-light">
                      {analysisResult.weather.uv_index > 7 ? 'High UV — use SPF 50+ and reapply.' : analysisResult.weather.humidity < 40 ? 'Low humidity — add hydrating serums.' : 'Maintain hydration and apply sunscreen.'}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AISkinAnalyzer;
