import { motion } from 'framer-motion';
import { X } from 'lucide-react';

// Translation object for internationalization
const t = {
  skinConcerns: 'Skin Concerns',
  selected: 'selected',
  selectedLabel: 'Selected:',
  acneBreakouts: 'Acne & Breakouts',
  darkSpots: 'Dark Spots',
  dullness: 'Dullness',
  fineLines: 'Fine Lines',
  dryness: 'Dryness',
  sensitivity: 'Sensitivity',
  largePores: 'Large Pores',
  unevenTexture: 'Uneven Texture',
  redness: 'Redness',
  excessOil: 'Excess Oil',
  scars: 'Scars',
  blackheads: 'Blackheads'
};

const SkinConcernTags = ({ selectedConcerns, onToggle, maxSelections = 5 }) => {
  const skinConcerns = [
    { value: 'acne', label: t.acneBreakouts, icon: '🔥' },
    { value: 'pigmentation', label: t.darkSpots, icon: '✨' },
    { value: 'dullness', label: t.dullness, icon: '💫' },
    { value: 'aging', label: t.fineLines, icon: '⏰' },
    { value: 'dryness', label: t.dryness, icon: '💧' },
    { value: 'sensitivity', label: t.sensitivity, icon: '🌹' },
    { value: 'large_pores', label: t.largePores, icon: '🔍' },
    { value: 'uneven_texture', label: t.unevenTexture, icon: '🌊' },
    { value: 'redness', label: t.redness, icon: '🔴' },
    { value: 'oiliness', label: t.excessOil, icon: '💎' },
    { value: 'scars', label: t.scars, icon: '🩹' },
    { value: 'blackheads', label: t.blackheads, icon: '⚫' }
  ];

  const handleToggle = (concern) => {
    if (selectedConcerns.includes(concern.value)) {
      onToggle(concern.value);
    } else if (selectedConcerns.length < maxSelections) {
      onToggle(concern.value);
    }
  };

  const isDisabled = (concern) => {
    return !selectedConcerns.includes(concern.value) && selectedConcerns.length >= maxSelections;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zerelle-coffee">{t.skinConcerns}</h3>
        <span className="text-sm text-zerelle-coffee-light">
          {selectedConcerns.length}/{maxSelections} {t.selected}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {skinConcerns.map((concern) => {
          const isSelected = selectedConcerns.includes(concern.value);
          const disabled = isDisabled(concern);

          return (
            <motion.button
              key={concern.value}
              whileHover={!disabled ? { scale: 1.02 } : {}}
              whileTap={!disabled ? { scale: 0.98 } : {}}
              onClick={() => handleToggle(concern)}
              disabled={disabled}
              className={`p-3 rounded-lg border-2 transition-all duration-200 text-center ${
                isSelected
                  ? 'border-zerelle-coffee bg-zerelle-tortilla'
                  : disabled
                  ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                  : 'border-zerelle-tortilla-dark hover:border-zerelle-coffee-light bg-white'
              }`}
            >
              <div className="text-2xl mb-1">{concern.icon}</div>
              <div className={`text-sm font-medium ${
                isSelected ? 'text-zerelle-coffee' : disabled ? 'text-gray-400' : 'text-zerelle-coffee-light'
              }`}>
                {concern.label}
              </div>
            </motion.button>
          );
        })}
      </div>

      {selectedConcerns.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2"
        >
          <span className="text-sm text-zerelle-coffee-light">{t.selectedLabel}</span>
          {selectedConcerns.map((concern) => {
            const concernData = skinConcerns.find(c => c.value === concern);
            return (
              <motion.span
                key={concern}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center space-x-1 px-3 py-1 bg-zerelle-coffee text-white rounded-full text-sm"
              >
                <span>{concernData?.icon}</span>
                <span>{concernData?.label}</span>
                <button
                  onClick={() => onToggle(concern)}
                  className="ml-1 hover:bg-white/20 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </motion.span>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default SkinConcernTags;