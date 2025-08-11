import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import React from 'react';

const SkinTonePicker = ({ selectedTone, selectedUndertone, onToneSelect, onUndertoneSelect }) => {
  const skinTones = [
    { value: 'fair', label: 'Fair', color: '#FFDBB4', description: 'Very light skin' },
    { value: 'light', label: 'Light', color: '#EDB98A', description: 'Light skin' },
    { value: 'medium_light', label: 'Medium Light', color: '#D08B5B', description: 'Medium light skin' },
    { value: 'medium', label: 'Medium', color: '#AE5D29', description: 'Medium skin' },
    { value: 'medium_dark', label: 'Medium Dark', color: '#8D4A43', description: 'Medium dark skin' },
    { value: 'dark', label: 'Dark', color: '#5C3836', description: 'Dark skin' },
    { value: 'very_dark', label: 'Very Dark', color: '#2D1B1B', description: 'Very dark skin' }
  ];

  const undertones = [
    { value: 'cool', label: 'Cool', description: 'Pink, red, or blue undertones', icon: '❄️' },
    { value: 'warm', label: 'Warm', description: 'Yellow, golden, or peachy undertones', icon: '☀️' },
    { value: 'neutral', label: 'Neutral', description: 'Balanced undertones', icon: '⚖️' }
  ];

  return (
    <div className="space-y-6">
      {/* Skin Tone Selection */}
      <div>
        <h3 className="text-lg font-semibold text-zerelle-coffee mb-4">Skin Tone</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {skinTones.map((tone) => (
            <motion.button
              key={tone.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onToneSelect(tone.value)}
              className={`relative p-4 rounded-lg border-2 transition-all duration-200 text-center ${
                selectedTone === tone.value
                  ? 'border-zerelle-coffee bg-zerelle-tortilla'
                  : 'border-zerelle-tortilla-dark hover:border-zerelle-coffee-light bg-white'
              }`}
            >
              {/* Color Swatch */}
              <div 
                className="w-12 h-12 rounded-full mx-auto mb-2 border-2 border-gray-200"
                style={{ backgroundColor: tone.color }}
              />
              
              {/* Selection Indicator */}
              {selectedTone === tone.value && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-6 h-6 bg-zerelle-coffee rounded-full flex items-center justify-center"
                >
                  <Check className="h-4 w-4 text-white" />
                </motion.div>
              )}
              
              <div className="font-medium text-zerelle-coffee mb-1">{tone.label}</div>
              <div className="text-xs text-zerelle-coffee-light">{tone.description}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Undertone Selection */}
      <div>
        <h3 className="text-lg font-semibold text-zerelle-coffee mb-4">Undertone</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {undertones.map((undertone) => (
            <motion.button
              key={undertone.value}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onUndertoneSelect(undertone.value)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-center ${
                selectedUndertone === undertone.value
                  ? 'border-zerelle-coffee bg-zerelle-tortilla'
                  : 'border-zerelle-tortilla-dark hover:border-zerelle-coffee-light bg-white'
              }`}
            >
              <div className="text-3xl mb-2">{undertone.icon}</div>
              <div className="font-medium text-zerelle-coffee mb-1">{undertone.label}</div>
              <div className="text-sm text-zerelle-coffee-light">{undertone.description}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* How to Determine Undertone */}
      <div className="bg-zerelle-tortilla-light rounded-lg p-4">
        <h4 className="font-semibold text-zerelle-coffee mb-2">How to Determine Your Undertone</h4>
        <div className="space-y-2 text-sm text-zerelle-coffee-light">
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">•</span>
            <span><strong>Cool:</strong> Veins appear blue/purple, silver jewelry looks better</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">•</span>
            <span><strong>Warm:</strong> Veins appear green, gold jewelry looks better</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">•</span>
            <span><strong>Neutral:</strong> Veins appear blue-green, both metals look good</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkinTonePicker;
