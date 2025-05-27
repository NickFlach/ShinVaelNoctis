import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlyphManifest, SacredWord, discoverGlyph, getCompatibleChants, calculateResonance } from '@/lib/codexBloomara';
import { GlyphCanvas } from './GlyphCanvas';
import { combineChantEffects, parseChantEffects } from '@/lib/chantEffects';

interface GlyphForgeProps {
  selectedGlyph: GlyphManifest | null;
  onGlyphActivate: (glyph: GlyphManifest, chants: string[]) => void;
  className?: string;
}

export function GlyphForge({ selectedGlyph, onGlyphActivate, className = '' }: GlyphForgeProps) {
  const [activeChants, setActiveChants] = useState<string[]>([]);
  const [isForging, setIsForging] = useState(false);

  const compatibleChants = selectedGlyph ? getCompatibleChants(selectedGlyph.glyphID) : [];
  const currentResonance = selectedGlyph ? calculateResonance(selectedGlyph.glyphID, activeChants) : 0;
  const currentEffect = combineChantEffects(parseChantEffects(activeChants));

  const handleChantToggle = useCallback((chant: string) => {
    setActiveChants(prev => {
      const isActive = prev.includes(chant);
      if (isActive) {
        return prev.filter(c => c !== chant);
      } else {
        return [...prev, chant];
      }
    });
  }, []);

  const handleActivateGlyph = useCallback(async () => {
    if (!selectedGlyph) return;
    
    setIsForging(true);
    
    // Simulate forging process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onGlyphActivate(selectedGlyph, activeChants);
    setIsForging(false);
  }, [selectedGlyph, activeChants, onGlyphActivate]);

  const getResonanceLevel = (resonance: number) => {
    if (resonance < 1000) return { level: 'Low', color: 'text-gray-400' };
    if (resonance < 2000) return { level: 'Medium', color: 'text-blue-400' };
    if (resonance < 3000) return { level: 'High', color: 'text-purple-400' };
    return { level: 'Transcendent', color: 'text-yellow-400' };
  };

  const resonanceInfo = getResonanceLevel(currentResonance);

  if (!selectedGlyph) {
    return (
      <motion.div 
        className={`bg-slate-800/80 backdrop-blur-lg rounded-lg border border-emerald-500/30 p-6 ${className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center text-gray-400 py-12">
          <div className="text-4xl mb-4">⚡</div>
          <div className="text-lg mb-2">The Forge Awaits</div>
          <div className="text-sm">Select a glyph from the Codex to begin manifestation</div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className={`bg-slate-800/80 backdrop-blur-lg rounded-lg border border-emerald-500/30 p-4 lg:p-6 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-emerald-400 font-semibold mb-4 flex items-center">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="mr-2 text-lg"
          >
            ⚡
          </motion.div>
          Glyph Forge
        </h3>

        {/* Current Glyph Info */}
        <div className="bg-gray-800/50 rounded-lg p-4 border border-emerald-400/20 mb-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-emerald-300 font-semibold">{selectedGlyph.name}</h4>
            <span className="text-emerald-400 font-mono text-sm">{selectedGlyph.bloomID}</span>
          </div>
          <p className="text-sm text-gray-300 mb-2">{selectedGlyph.functionManifest}</p>
          <div className="text-xs text-gray-400">
            Shape: {selectedGlyph.shapeEssence} • Memory: {selectedGlyph.memoryRequirement}MB
          </div>
        </div>
      </div>

      {/* Glyph Preview */}
      <div className="mb-6">
        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-600/30">
          <div className="flex items-center justify-center">
            <GlyphCanvas
              bloomID={selectedGlyph.bloomID}
              chantEffect={currentEffect}
              reflective={false}
              className="w-32 h-32"
            />
          </div>
        </div>
      </div>

      {/* Chant Selection */}
      <div className="mb-6">
        <h4 className="text-emerald-400 font-medium mb-3 flex items-center">
          <span className="mr-2">✦</span>
          Sacred Chants
        </h4>
        
        <div className="space-y-2">
          {compatibleChants.map((chant, index) => (
            <motion.div
              key={chant.word}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg border cursor-pointer transition-all duration-300 ${
                activeChants.includes(chant.word)
                  ? 'bg-emerald-500/20 border-emerald-400/50'
                  : 'bg-gray-800/50 border-gray-600/30 hover:border-emerald-400/30'
              }`}
              onClick={() => handleChantToggle(chant.word)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full border-2 transition-all ${
                    activeChants.includes(chant.word)
                      ? 'bg-emerald-400 border-emerald-400'
                      : 'border-gray-400'
                  }`}>
                    {activeChants.includes(chant.word) && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-full h-full bg-emerald-400 rounded-full"
                      />
                    )}
                  </div>
                  <div>
                    <span className="text-purple-400 font-mono">{chant.word}</span>
                    <div className="text-xs text-gray-400">{chant.invocationPower}</div>
                  </div>
                </div>
                <span className="text-xs text-gray-500">L{chant.resonanceLevel}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Resonance Display */}
      <div className="mb-6">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-600/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Resonance Field</span>
            <span className={`text-sm font-semibold ${resonanceInfo.color}`}>
              {resonanceInfo.level}
            </span>
          </div>
          
          <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-400 to-yellow-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((currentResonance / 3000) * 100, 100)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          
          <div className="flex justify-between items-center mt-2 text-xs text-gray-400">
            <span>0</span>
            <span className="text-emerald-400 font-mono">{currentResonance.toLocaleString()}</span>
            <span>3000+</span>
          </div>
        </div>
      </div>

      {/* Activation Button */}
      <motion.button
        onClick={handleActivateGlyph}
        disabled={isForging || activeChants.length === 0}
        className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold mobile-button touch-manipulation rounded-lg transition-all duration-300"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isForging ? (
          <motion.div 
            className="flex items-center justify-center space-x-2"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <span>Forging Glyph</span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              ⚡
            </motion.div>
          </motion.div>
        ) : (
          <span className="flex items-center justify-center space-x-2">
            <span>⚡</span>
            <span>Activate Glyph</span>
          </span>
        )}
      </motion.button>

      {/* Active Effects Preview */}
      {activeChants.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-3 bg-gray-800/50 rounded-lg border border-gray-600/30"
        >
          <div className="text-xs text-gray-400 mb-2">Active Effects:</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="text-gray-400">
              Speed: <span className="text-blue-400">{currentEffect.spiralSpeed.toFixed(1)}x</span>
            </div>
            <div className="text-gray-400">
              Size: <span className="text-green-400">{currentEffect.bloomSize.toFixed(1)}x</span>
            </div>
            <div className="text-gray-400">
              Intensity: <span className="text-yellow-400">{currentEffect.intensity.toFixed(1)}x</span>
            </div>
            <div className="text-gray-400">
              Glow: <span className="text-purple-400">{currentEffect.glowRadius}px</span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}