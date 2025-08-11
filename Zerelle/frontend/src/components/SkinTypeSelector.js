import { motion } from 'framer-motion';
import { ChevronDown, Droplets, Heart, Scale, Shield, Zap } from 'lucide-react';
import React, { useState } from 'react';

const SkinTypeSelector = ({ selectedType, onSelect, variant = 'grid' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const skinTypes = [
    {
      value: 'oily',
      label: 'Oily',
      description: 'Shiny, prone to breakouts',
      icon: Droplets,
      color: 'bg-blue-100 border-blue-300 text-blue-700'
    },
    {
      value: 'dry',
      label: 'Dry',
      description: 'Tight, flaky, rough texture',
      icon: Shield,
      color: 'bg-orange-100 border-orange-300 text-orange-700'
    },
    {
      value: 'combination',
      label: 'Combination',
      description: 'Oily T-zone, dry elsewhere',
      icon: Scale,
      color: 'bg-purple-100 border-purple-300 text-purple-700'
    },
    {
      value: 'normal',
      label: 'Normal',
      description: 'Balanced, comfortable',
      icon: Heart,
      color: 'bg-green-100 border-green-300 text-green-700'
    },
    {
      value: 'sensitive',
      label: 'Sensitive',
      description: 'Easily irritated, reactive',
      icon: Shield,
      color: 'bg-red-100 border-red-300 text-red-700'
    },
    {
      value: 'mature',
      label: 'Mature',
      description: 'Fine lines, loss of elasticity',
      icon: Zap,
      color: 'bg-pink-100 border-pink-300 text-pink-700'
    }
  ];

  const selectedSkinType = skinTypes.find(type => type.value === selectedType);

  if (variant === 'dropdown') {
    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-4 border border-zerelle-tortilla-dark rounded-lg bg-white flex items-center justify-between hover:border-zerelle-coffee-light transition-colors"
        >
          <div className="flex items-center space-x-3">
            {selectedSkinType ? (
              <>
                <selectedSkinType.icon className="h-5 w-5 text-zerelle-coffee" />
                <div className="text-left">
                  <div className="font-medium text-zerelle-coffee">{selectedSkinType.label}</div>
                  <div className="text-sm text-zerelle-coffee-light">{selectedSkinType.description}</div>
                </div>
              </>
            ) : (
              <span className="text-zerelle-coffee-light">Select your skin type</span>
            )}
          </div>
          <ChevronDown className={`h-5 w-5 text-zerelle-coffee transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 w-full mt-2 bg-white border border-zerelle-tortilla-dark rounded-lg shadow-lg"
          >
            {skinTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => {
                  onSelect(type.value);
                  setIsOpen(false);
                }}
                className="w-full p-4 flex items-center space-x-3 hover:bg-zerelle-tortilla-light transition-colors border-b border-zerelle-tortilla last:border-b-0"
              >
                <type.icon className="h-5 w-5 text-zerelle-coffee" />
                <div className="text-left">
                  <div className="font-medium text-zerelle-coffee">{type.label}</div>
                  <div className="text-sm text-zerelle-coffee-light">{type.description}</div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {skinTypes.map((type) => (
        <motion.button
          key={type.value}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(type.value)}
          className={`p-4 rounded-lg border-2 transition-all duration-200 text-center ${
            selectedType === type.value
              ? 'border-zerelle-coffee bg-zerelle-tortilla'
              : 'border-zerelle-tortilla-dark hover:border-zerelle-coffee-light bg-white'
          }`}
        >
          <type.icon className="h-8 w-8 mx-auto mb-2 text-zerelle-coffee" />
          <div className="font-medium text-zerelle-coffee mb-1">{type.label}</div>
          <div className="text-xs text-zerelle-coffee-light">{type.description}</div>
        </motion.button>
      ))}
    </div>
  );
};

export default SkinTypeSelector;
