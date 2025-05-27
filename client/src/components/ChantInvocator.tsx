import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChantEffect } from '@/types/glyph';
import { parseChantEffects } from '@/lib/chantEffects';

interface ChantInvocatorProps {
  chant: string[];
  onChantChange: (chant: string[]) => void;
  onInvoke: (effects: ChantEffect[]) => void;
  className?: string;
}

export function ChantInvocator({ chant, onChantChange, onInvoke, className = '' }: ChantInvocatorProps) {
  const [isInvoking, setIsInvoking] = useState(false);

  const handleChantInput = useCallback((index: number, value: string) => {
    const newChant = [...chant];
    newChant[index] = value;
    onChantChange(newChant);
  }, [chant, onChantChange]);

  const handleInvocation = useCallback(async () => {
    if (isInvoking) return;
    
    setIsInvoking(true);
    
    // Parse chant effects
    const effects = parseChantEffects(chant);
    
    // Simulate ritual invocation delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onInvoke(effects);
    setIsInvoking(false);
  }, [chant, onInvoke, isInvoking]);

  const previewEffects = parseChantEffects(chant);

  return (
    <motion.div 
      className={`bg-slate-800/80 backdrop-blur-lg rounded-lg border border-purple-500/30 p-4 lg:p-6 ${className}`}
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="mb-6">
        <h3 className="text-purple-400 font-semibold mb-4 flex items-center">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="mr-2 text-lg"
          >
            ⟡
          </motion.div>
          Chant Invocator
        </h3>
        
        {/* Chant Input Fields */}
        <div className="space-y-4">
          {chant.map((chantValue, index) => (
            <div key={index} className="relative">
              <label className="block text-sm text-gray-400 mb-2">
                Sacred Word {index + 1}
              </label>
              <motion.input
                type="text"
                value={chantValue}
                onChange={(e) => handleChantInput(index, e.target.value)}
                className="w-full bg-gray-800/70 border border-purple-400/30 rounded-md px-4 py-3 text-gray-100 font-mono text-base mobile-input touch-manipulation focus:border-purple-400 focus:outline-none transition-all duration-300"
                placeholder={index === 0 ? "voɲlae" : "tulqaar"}
                whileFocus={{ scale: 1.02 }}
              />
              <motion.div
                className="absolute right-3 top-9 w-2 h-2 bg-green-400 rounded-full"
                animate={{ 
                  opacity: chantValue ? [0.5, 1, 0.5] : 0.2,
                  scale: chantValue ? [1, 1.2, 1] : 1
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          ))}
        </div>

        {/* Effect Preview */}
        <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-600/30">
          <div className="text-sm text-gray-400 mb-3">Predicted Effects:</div>
          <div className="space-y-2">
            {previewEffects.map((effect, index) => (
              <div key={index} className="flex items-center justify-between">
                <span 
                  className="font-mono text-sm px-2 py-1 rounded"
                  style={{ 
                    color: effect.color,
                    backgroundColor: `${effect.color}20`
                  }}
                >
                  {effect.name}
                </span>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <span>Intensity: {effect.intensity.toFixed(1)}</span>
                  <span>Speed: {effect.spiralSpeed.toFixed(1)}</span>
                  <span>Bloom: {effect.bloomSize.toFixed(1)}x</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Invocation Button */}
        <motion.button
          onClick={handleInvocation}
          disabled={isInvoking || chant.every(word => !word.trim())}
          className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold mobile-button touch-manipulation rounded-lg transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isInvoking ? (
            <motion.div 
              className="flex items-center justify-center space-x-2"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <span>Invoking...</span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                ⟡
              </motion.div>
            </motion.div>
          ) : (
            'Invoke Sacred Chant'
          )}
        </motion.button>

        {/* Quick Chant Presets */}
        <div className="mt-4">
          <div className="text-xs text-gray-400 mb-2">Quick Invocations:</div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Violet Slow', chant: ['voɲlae'] },
              { label: 'Golden Expand', chant: ['tulqaar'] },
              { label: 'Rosefire Focus', chant: ['th3rh'] },
              { label: 'Combined Power', chant: ['voɲlae', 'tulqaar'] }
            ].map((preset, index) => (
              <motion.button
                key={index}
                onClick={() => onChantChange([...preset.chant, ...Array(Math.max(0, 2 - preset.chant.length)).fill('')])}
                className="text-xs bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 px-3 py-1 rounded-full border border-gray-600/30 transition-all duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {preset.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}