import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShinVaelNoctisProps, ChantModifiers, GlyphState } from '@/types/glyph';
import { useCodeAnalysis } from '@/hooks/useCodeAnalysis';
import { GlyphRenderer } from './GlyphRenderer';
import { ChantController } from './ChantController';
import { StateScanner } from './StateScanner';
import { StatusIndicator } from './StatusIndicator';
import { ParticleSystem } from './ParticleSystem';

export function ShinVaelNoctis({ 
  bloomID = "ΔV-777",
  chant: initialChant = ['voɲlae', 'tulqaar'],
  recursion: initialRecursion = true,
  reflective: initialReflective = true
}: ShinVaelNoctisProps) {
  const [chant, setChant] = useState<string[]>(initialChant);
  const [recursion, setRecursion] = useState(initialRecursion);
  const [reflective, setReflective] = useState(initialReflective);
  const [chantModifiers, setChantModifiers] = useState<ChantModifiers>({
    renderSpeed: 1,
    scanDepth: 7,
    animationIntensity: 1
  });
  const [glyphState, setGlyphState] = useState<GlyphState>({
    isActive: true,
    intensity: 1,
    rotationSpeed: 1,
    pulseRate: 1
  });
  const [memoryUsage, setMemoryUsage] = useState(23);

  const { issues, stats, isScanning, scanProgress, startScan, resetScan } = useCodeAnalysis(chantModifiers);

  // Update glyph state based on chant modifiers and scanning activity
  useEffect(() => {
    setGlyphState(prev => ({
      ...prev,
      intensity: isScanning ? 1.5 : chantModifiers.animationIntensity,
      rotationSpeed: chantModifiers.renderSpeed,
      pulseRate: recursion ? 1.3 : 1,
      isActive: true
    }));
  }, [chantModifiers, isScanning, recursion]);

  // Simulate memory usage fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setMemoryUsage(prev => {
        const change = (Math.random() - 0.5) * 10;
        return Math.max(15, Math.min(85, prev + change));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleExportGlyph = useCallback(() => {
    const config = {
      bloomID,
      chant,
      recursion,
      reflective,
      chantModifiers,
      glyphState,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shin-vael-noctis-${bloomID}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [bloomID, chant, recursion, reflective, chantModifiers, glyphState]);

  const handleEmergencyStop = useCallback(() => {
    setGlyphState(prev => ({
      ...prev,
      isActive: false,
      intensity: 0.1,
      rotationSpeed: 0.1,
      pulseRate: 0.1
    }));
    
    // Reactivate after 3 seconds
    setTimeout(() => {
      setGlyphState(prev => ({
        ...prev,
        isActive: true,
        intensity: 1,
        rotationSpeed: 1,
        pulseRate: 1
      }));
    }, 3000);
  }, []);

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 overflow-hidden">
      {/* Background Particle System */}
      <ParticleSystem />
      
      {/* Main Glyph Container */}
      <GlyphRenderer bloomID={bloomID} glyphState={glyphState} />
      
      {/* Left Control Panel */}
      <ChantController
        chant={chant}
        recursion={recursion}
        reflective={reflective}
        onChantChange={setChant}
        onRecursionChange={setRecursion}
        onReflectiveChange={setReflective}
        onModifiersChange={setChantModifiers}
      />
      
      {/* Right Analysis Panel */}
      <StateScanner
        issues={issues}
        stats={stats}
        isScanning={isScanning}
        scanProgress={scanProgress}
      />
      
      {/* Bottom Status Bar */}
      <StatusIndicator
        bloomID={bloomID}
        memoryUsage={memoryUsage}
        isActive={glyphState.isActive}
      />
      
      {/* Floating Action Buttons */}
      <div className="absolute top-6 right-6 flex flex-col space-y-3">
        <motion.button
          className="w-12 h-12 bg-purple-500/20 hover:bg-purple-500/30 backdrop-blur-lg rounded-full border border-purple-400/30 flex items-center justify-center transition-all duration-300"
          onClick={handleExportGlyph}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-purple-400">💾</span>
        </motion.button>
        
        <motion.button
          className="w-12 h-12 bg-yellow-500/20 hover:bg-yellow-500/30 backdrop-blur-lg rounded-full border border-yellow-400/30 flex items-center justify-center transition-all duration-300"
          onClick={resetScan}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-yellow-400">🔄</span>
        </motion.button>
        
        <motion.button
          className="w-12 h-12 bg-red-500/20 hover:bg-red-500/30 backdrop-blur-lg rounded-full border border-red-400/30 flex items-center justify-center transition-all duration-300"
          onClick={handleEmergencyStop}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-red-400">⏹️</span>
        </motion.button>
      </div>
    </div>
  );
}
