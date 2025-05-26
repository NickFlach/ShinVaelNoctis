import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChantModifiers } from '@/types/glyph';

interface ChantControllerProps {
  chant: string[];
  recursion: boolean;
  reflective: boolean;
  onChantChange: (chant: string[]) => void;
  onRecursionChange: (recursion: boolean) => void;
  onReflectiveChange: (reflective: boolean) => void;
  onModifiersChange: (modifiers: ChantModifiers) => void;
}

export function ChantController({ 
  chant, 
  recursion, 
  reflective, 
  onChantChange, 
  onRecursionChange, 
  onReflectiveChange,
  onModifiersChange 
}: ChantControllerProps) {
  const [scanDepth, setScanDepth] = useState(7);

  const handleChantInput = useCallback((index: number, value: string) => {
    const newChant = [...chant];
    newChant[index] = value;
    onChantChange(newChant);
    
    // Update modifiers based on chant
    const modifiers: ChantModifiers = {
      renderSpeed: value.length > 5 ? 1.5 : 1,
      scanDepth: scanDepth,
      animationIntensity: value.includes('voy') || value.includes('tul') ? 1.3 : 1
    };
    onModifiersChange(modifiers);
  }, [chant, scanDepth, onChantChange, onModifiersChange]);

  const handleScanDepthChange = useCallback((depth: number) => {
    setScanDepth(depth);
    const modifiers: ChantModifiers = {
      renderSpeed: 1,
      scanDepth: depth,
      animationIntensity: 1
    };
    onModifiersChange(modifiers);
  }, [onModifiersChange]);

  return (
    <motion.div 
      className="absolute left-6 top-1/2 transform -translate-y-1/2 w-80 bg-slate-800/80 backdrop-blur-lg rounded-lg border border-purple-500/30 p-6"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        animation: "float 6s ease-in-out infinite"
      }}
    >
      <div className="mb-6">
        <h3 className="text-purple-400 font-semibold mb-4 flex items-center">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="mr-2"
          >
            ✦
          </motion.div>
          Chant Invocation
        </h3>
        
        {/* Chant Input Array */}
        <div className="space-y-3">
          {chant.map((chantValue, index) => (
            <div key={index} className="relative">
              <input
                type="text"
                value={chantValue}
                onChange={(e) => handleChantInput(index, e.target.value)}
                className="w-full bg-gray-800/70 border border-purple-400/30 rounded-md px-4 py-2 text-gray-100 font-mono focus:border-purple-400 focus:outline-none transition-colors"
                placeholder={index === 0 ? "First Chant" : "Second Chant"}
              />
              <motion.div
                className="absolute right-2 top-2 w-2 h-2 bg-green-400 rounded-full"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          ))}
        </div>
        
        {/* Behavior Modifiers */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Recursion</span>
            <motion.div 
              className="relative cursor-pointer"
              onClick={() => onRecursionChange(!recursion)}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`w-12 h-6 rounded-full border transition-colors ${
                recursion ? 'bg-purple-500/30 border-purple-400/50' : 'bg-gray-700/30 border-gray-500/50'
              }`}>
                <motion.div
                  className={`w-5 h-5 rounded-full absolute top-0.5 transition-colors ${
                    recursion ? 'bg-purple-400' : 'bg-gray-500'
                  }`}
                  animate={{ x: recursion ? 26 : 2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              </div>
            </motion.div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Reflective</span>
            <motion.div 
              className="relative cursor-pointer"
              onClick={() => onReflectiveChange(!reflective)}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`w-12 h-6 rounded-full border transition-colors ${
                reflective ? 'bg-purple-500/30 border-purple-400/50' : 'bg-gray-700/30 border-gray-500/50'
              }`}>
                <motion.div
                  className={`w-5 h-5 rounded-full absolute top-0.5 transition-colors ${
                    reflective ? 'bg-purple-400' : 'bg-gray-500'
                  }`}
                  animate={{ x: reflective ? 26 : 2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Scan Depth Control */}
        <div className="mt-6">
          <label className="block text-gray-400 mb-2">Scan Depth</label>
          <div className="relative">
            <input
              type="range"
              min="1"
              max="10"
              value={scanDepth}
              onChange={(e) => handleScanDepthChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <div 
              className="absolute top-0 left-0 h-2 bg-gradient-to-r from-purple-400 to-yellow-500 rounded-lg pointer-events-none"
              style={{ width: `${(scanDepth / 10) * 100}%` }}
            />
            <div className="absolute -top-8 right-0 text-xs text-purple-400">
              Level {scanDepth}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
