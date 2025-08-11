import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import React from 'react';

const FaceShapeSelector = ({ selectedShape, onSelect }) => {
  const faceShapes = [
    {
      value: 'oval',
      label: 'Oval',
      description: 'Balanced proportions, slightly longer than wide',
      tips: ['Most versatile shape', 'Suits most hairstyles and accessories', 'Considered the ideal face shape'],
      svg: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <ellipse cx="50" cy="60" rx="35" ry="45" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      value: 'round',
      label: 'Round',
      description: 'Equal width and length, soft angles',
      tips: ['Add height with hairstyles', 'Angular accessories work well', 'Avoid round frames'],
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      value: 'square',
      label: 'Square',
      description: 'Strong jawline, equal width and length',
      tips: ['Soften angles with rounded accessories', 'Layered hairstyles work well', 'Avoid square frames'],
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="20" y="20" width="60" height="60" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      value: 'heart',
      label: 'Heart',
      description: 'Wide forehead, narrow chin',
      tips: ['Balance with chin-length styles', 'Avoid heavy forehead accessories', 'Side-swept bangs work well'],
      svg: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <path d="M50 20 L80 60 L70 100 L30 100 L20 60 Z" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      value: 'diamond',
      label: 'Diamond',
      description: 'Angular, wide cheekbones, narrow forehead and chin',
      tips: ['Soft, textured hairstyles', 'Avoid angular accessories', 'Side parts work well'],
      svg: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <path d="M50 20 L80 50 L50 100 L20 50 Z" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      value: 'oblong',
      label: 'Oblong',
      description: 'Longer than wide, straight sides',
      tips: ['Add width with hairstyles', 'Avoid long, straight styles', 'Side-swept bangs work well'],
      svg: (
        <svg viewBox="0 0 100 140" className="w-full h-full">
          <rect x="25" y="20" width="50" height="100" rx="25" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    }
  ];

  const selectedFaceShape = faceShapes.find(shape => shape.value === selectedShape);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-zerelle-coffee mb-4">Face Shape</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {faceShapes.map((shape) => (
            <motion.button
              key={shape.value}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(shape.value)}
              className={`relative p-4 rounded-lg border-2 transition-all duration-200 text-center ${
                selectedShape === shape.value
                  ? 'border-zerelle-coffee bg-zerelle-tortilla'
                  : 'border-zerelle-tortilla-dark hover:border-zerelle-coffee-light bg-white'
              }`}
            >
              {/* Selection Indicator */}
              {selectedShape === shape.value && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-6 h-6 bg-zerelle-coffee rounded-full flex items-center justify-center"
                >
                  <Check className="h-4 w-4 text-white" />
                </motion.div>
              )}
              
              {/* Face Shape Illustration */}
              <div className="w-16 h-16 mx-auto mb-3 text-zerelle-coffee">
                {shape.svg}
              </div>
              
              <div className="font-medium text-zerelle-coffee mb-1">{shape.label}</div>
              <div className="text-xs text-zerelle-coffee-light">{shape.description}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Styling Tips for Selected Face Shape */}
      {selectedFaceShape && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zerelle-tortilla-light rounded-lg p-4"
        >
          <h4 className="font-semibold text-zerelle-coffee mb-3">
            Styling Tips for {selectedFaceShape.label} Face Shape
          </h4>
          <div className="space-y-2">
            {selectedFaceShape.tips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-2">
                <span className="text-zerelle-coffee font-medium">•</span>
                <span className="text-sm text-zerelle-coffee-light">{tip}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* How to Determine Face Shape */}
      <div className="bg-zerelle-tortilla-light rounded-lg p-4">
        <h4 className="font-semibold text-zerelle-coffee mb-2">How to Determine Your Face Shape</h4>
        <div className="space-y-2 text-sm text-zerelle-coffee-light">
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">1.</span>
            <span>Pull your hair back and look in the mirror</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">2.</span>
            <span>Trace the outline of your face with a washable marker</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">3.</span>
            <span>Compare the shape to the illustrations above</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaceShapeSelector;
