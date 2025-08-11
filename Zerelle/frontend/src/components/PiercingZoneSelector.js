import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import React, { useState } from 'react';

// Translation object for internationalization
const t = {
  piercingZones: 'Piercing Zones',
  clickFaceDiagram: 'Click on the face diagram to select your piercings',
  earLobe: 'Ear Lobe',
  classicVersatile: 'Classic and versatile',
  earCartilage: 'Ear Cartilage',
  trendyEdgy: 'Trendy and edgy',
  noseSide: 'Nose Side',
  popularFlattering: 'Popular and flattering',
  noseSeptum: 'Nose Septum',
  boldStatement: 'Bold and statement-making',
  lipSide: 'Lip Side',
  edgyFashionable: 'Edgy and fashionable',
  lipCenter: 'Lip Center',
  boldDramatic: 'Bold and dramatic',
  eyebrow: 'Eyebrow',
  alternativeTrendy: 'Alternative and trendy',
  tongue: 'Tongue',
  hiddenPlayful: 'Hidden and playful',
  yourSelectedPiercings: 'Your Selected Piercings',
  recommendedStyles: 'Recommended Styles:',
  piercingCareTips: 'Piercing Care Tips',
  cleanSaline: 'Clean with saline solution twice daily',
  avoidTouching: 'Avoid touching with dirty hands',
  dontRemove: "Don't remove jewelry during healing",
  healingTime: 'Healing time varies by location (6-12 months)',
  studs: 'Studs',
  hoops: 'Hoops',
  danglyEarrings: 'Dangly earrings',
  smallStuds: 'Small studs',
  hoopRings: 'Hoop rings',
  bars: 'Bars',
  diamonds: 'Diamonds',
  horseshoeRings: 'Horseshoe rings',
  clickers: 'Clickers',
  labretStuds: 'Labret studs',
  medusaStuds: 'Medusa studs',
  verticalLabret: 'Vertical labret',
  monroe: 'Monroe',
  curvedBarbells: 'Curved barbells',
  straightBarbells: 'Straight barbells',
  rings: 'Rings'
};

const PiercingZoneSelector = ({ selectedPiercings, onToggle }) => {
  const [hoveredZone, setHoveredZone] = useState(null);

  const piercingZones = [
    {
      id: 'ear_lobe',
      label: t.earLobe,
      description: t.classicVersatile,
      recommendations: [t.studs, t.hoops, t.danglyEarrings],
      position: { x: 20, y: 50 },
      size: 'small'
    },
    {
      id: 'ear_cartilage',
      label: t.earCartilage,
      description: t.trendyEdgy,
      recommendations: [t.smallStuds, t.hoopRings, t.bars],
      position: { x: 15, y: 35 },
      size: 'small'
    },
    {
      id: 'nose_side',
      label: t.noseSide,
      description: t.popularFlattering,
      recommendations: [t.smallStuds, t.hoopRings, t.diamonds],
      position: { x: 50, y: 45 },
      size: 'small'
    },
    {
      id: 'nose_septum',
      label: t.noseSeptum,
      description: t.boldStatement,
      recommendations: [t.hoopRings, t.horseshoeRings, t.clickers],
      position: { x: 50, y: 50 },
      size: 'small'
    },
    {
      id: 'lip_side',
      label: t.lipSide,
      description: t.edgyFashionable,
      recommendations: [t.labretStuds, t.hoopRings, t.bars],
      position: { x: 45, y: 65 },
      size: 'small'
    },
    {
      id: 'lip_center',
      label: t.lipCenter,
      description: t.boldDramatic,
      recommendations: [t.medusaStuds, t.verticalLabret, t.monroe],
      position: { x: 50, y: 70 },
      size: 'small'
    },
    {
      id: 'eyebrow',
      label: t.eyebrow,
      description: t.alternativeTrendy,
      recommendations: [t.curvedBarbells, t.straightBarbells, t.rings],
      position: { x: 35, y: 30 },
      size: 'small'
    },
    {
      id: 'tongue',
      label: t.tongue,
      description: t.hiddenPlayful,
      recommendations: [t.straightBarbells, t.curvedBarbells, t.studs],
      position: { x: 50, y: 80 },
      size: 'small'
    }
  ];

  const isSelected = (zoneId) => selectedPiercings.includes(zoneId);

  const getZoneSize = (size) => {
    switch (size) {
      case 'small': return 'w-3 h-3';
      case 'medium': return 'w-4 h-4';
      case 'large': return 'w-5 h-5';
      default: return 'w-3 h-3';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-zerelle-coffee mb-4">{t.piercingZones}</h3>
        <p className="text-zerelle-coffee-light mb-4">
          {t.clickFaceDiagram}
        </p>
      </div>

      {/* Interactive Face Diagram */}
      <div className="relative bg-white rounded-lg border-2 border-zerelle-tortilla p-8">
        <div className="relative w-64 h-80 mx-auto">
          {/* Face Outline */}
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Face shape */}
            <ellipse cx="50" cy="50" rx="35" ry="40" fill="none" stroke="#6F4E37" strokeWidth="1" opacity="0.3"/>
            
            {/* Eyes */}
            <ellipse cx="40" cy="40" rx="3" ry="2" fill="#6F4E37" opacity="0.5"/>
            <ellipse cx="60" cy="40" rx="3" ry="2" fill="#6F4E37" opacity="0.5"/>
            
            {/* Nose */}
            <path d="M50 45 L50 55" stroke="#6F4E37" strokeWidth="1" opacity="0.5"/>
            
            {/* Mouth */}
            <ellipse cx="50" cy="65" rx="8" ry="3" fill="none" stroke="#6F4E37" strokeWidth="1" opacity="0.5"/>
          </svg>

          {/* Piercing Zones */}
          {piercingZones.map((zone) => (
            <motion.button
              key={zone.id}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onToggle(zone.id)}
              onMouseEnter={() => setHoveredZone(zone.id)}
              onMouseLeave={() => setHoveredZone(null)}
              className={`absolute ${getZoneSize(zone.size)} rounded-full transition-all duration-200 ${
                isSelected(zone.id)
                  ? 'bg-zerelle-coffee border-2 border-white'
                  : 'bg-zerelle-tortilla border-2 border-zerelle-coffee hover:bg-zerelle-coffee-light'
              }`}
              style={{
                left: `${zone.position.x}%`,
                top: `${zone.position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {isSelected(zone.id) && (
                <X className="w-full h-full text-white p-0.5" />
              )}
            </motion.button>
          ))}
        </div>

        {/* Zone Labels */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          {piercingZones.map((zone) => (
            <div
              key={zone.id}
              className={`p-2 rounded text-center transition-colors ${
                isSelected(zone.id)
                  ? 'bg-zerelle-coffee text-white'
                  : 'bg-zerelle-tortilla-light text-zerelle-coffee-light'
              }`}
            >
              {zone.label}
            </div>
          ))}
        </div>
      </div>

      {/* Selected Piercings with Recommendations */}
      {selectedPiercings.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h4 className="font-semibold text-zerelle-coffee">{t.yourSelectedPiercings}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedPiercings.map((piercingId) => {
              const zone = piercingZones.find(z => z.id === piercingId);
              return (
                <motion.div
                  key={piercingId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-lg border border-zerelle-tortilla p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-zerelle-coffee">{zone.label}</h5>
                    <button
                      onClick={() => onToggle(piercingId)}
                      className="text-zerelle-coffee-light hover:text-zerelle-coffee"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm text-zerelle-coffee-light mb-3">{zone.description}</p>
                  <div>
                    <span className="text-xs font-medium text-zerelle-coffee">{t.recommendedStyles}</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {zone.recommendations.map((rec, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-zerelle-tortilla-light text-zerelle-coffee rounded-full text-xs"
                        >
                          {rec}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Piercing Care Tips */}
      <div className="bg-zerelle-tortilla-light rounded-lg p-4">
        <h4 className="font-semibold text-zerelle-coffee mb-2">{t.piercingCareTips}</h4>
        <div className="space-y-2 text-sm text-zerelle-coffee-light">
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">•</span>
            <span>{t.cleanSaline}</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">•</span>
            <span>{t.avoidTouching}</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">•</span>
            <span>{t.dontRemove}</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-zerelle-coffee font-medium">•</span>
            <span>{t.healingTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PiercingZoneSelector;
