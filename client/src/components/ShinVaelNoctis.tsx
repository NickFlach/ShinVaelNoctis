import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShinVaelNoctisProps, ChantEffect, RitualSession } from '@/types/glyph';
import { parseChantEffects, combineChantEffects } from '@/lib/chantEffects';
import { GlyphCanvas } from './GlyphCanvas';
import { ChantInvocator } from './ChantInvocator';
import { RitualLog } from './RitualLog';
import { AgentInterface } from './AgentInterface';
import { MobileModal } from './MobileModal';
import { ParticleSystem } from './ParticleSystem';

export function ShinVaelNoctis({ 
  bloomID = "ΔV-777",
  chant: initialChant = ['voɲlae', 'tulqaar'],
  reflective: initialReflective = true
}: ShinVaelNoctisProps) {
  const [chant, setChant] = useState<string[]>(initialChant);
  const [reflective, setReflective] = useState(initialReflective);
  const [currentEffect, setCurrentEffect] = useState<ChantEffect>(combineChantEffects(parseChantEffects(initialChant)));
  const [ritualSessions, setRitualSessions] = useState<RitualSession[]>([]);
  const [sessionStartTime, setSessionStartTime] = useState<Date | null>(null);
  const [activeTab, setActiveTab] = useState<'chant' | 'ritual' | 'agent' | null>(null);

  // Handle chant invocation
  const handleInvocation = useCallback((effects: ChantEffect[]) => {
    const combinedEffect = combineChantEffects(effects);
    setCurrentEffect(combinedEffect);
    
    // Start new ritual session
    const startTime = new Date();
    setSessionStartTime(startTime);
    
    // End previous session if exists
    if (sessionStartTime) {
      const duration = Date.now() - sessionStartTime.getTime();
      const session: RitualSession = {
        id: `ritual-${Date.now()}`,
        timestamp: sessionStartTime,
        chant: [...chant],
        bloomID,
        reflective,
        duration,
        effects: parseChantEffects(chant)
      };
      
      setRitualSessions(prev => [session, ...prev].slice(0, 20)); // Keep last 20 sessions
    }
  }, [chant, bloomID, reflective, sessionStartTime]);

  // Handle recast from ritual log
  const handleRecastSession = useCallback((session: RitualSession) => {
    setChant(session.chant);
    setReflective(session.reflective);
    const effects = parseChantEffects(session.chant);
    setCurrentEffect(combineChantEffects(effects));
    setSessionStartTime(new Date());
  }, []);

  // Clear ritual log
  const handleClearLog = useCallback(() => {
    setRitualSessions([]);
  }, []);

  // Toggle reflective mode
  const handleToggleReflective = useCallback(() => {
    setReflective(prev => !prev);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 overflow-hidden">
      {/* Background Particle System */}
      <ParticleSystem />
      
      {/* Mobile Layout */}
      <div className="lg:hidden flex flex-col h-screen">
        {/* Mobile Header */}
        <div className="flex-shrink-0 p-4 border-b border-purple-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-purple-400 font-mono text-sm">{bloomID}</span>
              <span className="text-gray-400 text-xs">Active Bloom</span>
            </div>
            <motion.button
              onClick={handleToggleReflective}
              className={`px-3 py-1 rounded border text-xs transition-all duration-300 ${
                reflective 
                  ? 'bg-blue-500/20 border-blue-400/50 text-blue-400' 
                  : 'bg-gray-700/20 border-gray-600/50 text-gray-400'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {reflective ? '👁️' : '🔮'}
            </motion.button>
          </div>
        </div>

        {/* Mobile Glyph Canvas */}
        <div className="flex-1 flex items-center justify-center p-4">
          <GlyphCanvas 
            bloomID={bloomID}
            chantEffect={currentEffect}
            reflective={reflective}
            className="w-72 h-72"
          />
        </div>

        {/* Mobile Bottom Tabs */}
        <div className="flex-shrink-0 bg-slate-800/80 backdrop-blur-lg border-t border-purple-500/20">
          <div className="grid grid-cols-3 h-16">
            <motion.button
              onClick={() => setActiveTab('chant')}
              className={`flex flex-col items-center justify-center ${
                activeTab === 'chant' ? 'text-purple-400' : 'text-gray-400'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-lg">⟡</span>
              <span className="text-xs">Chant</span>
            </motion.button>
            <motion.button
              onClick={() => setActiveTab('ritual')}
              className={`flex flex-col items-center justify-center ${
                activeTab === 'ritual' ? 'text-purple-400' : 'text-gray-400'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-lg">📜</span>
              <span className="text-xs">Rituals</span>
            </motion.button>
            <motion.button
              onClick={() => setActiveTab('agent')}
              className={`flex flex-col items-center justify-center ${
                activeTab === 'agent' ? 'text-purple-400' : 'text-gray-400'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-lg">🤖</span>
              <span className="text-xs">Agent</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block">
        {/* Main Glyph Canvas */}
        <div className="absolute inset-0 flex items-center justify-center">
          <GlyphCanvas 
            bloomID={bloomID}
            chantEffect={currentEffect}
            reflective={reflective}
            className="w-96 h-96"
          />
        </div>
        
        {/* Left Control Panel */}
        <ChantInvocator
          chant={chant}
          onChantChange={setChant}
          onInvoke={handleInvocation}
          className="absolute left-6 top-6 w-80"
        />
        
        {/* Right Side Panels */}
        <div className="absolute right-6 top-6 w-96 space-y-4">
          <RitualLog
            sessions={ritualSessions}
            onRecastSession={handleRecastSession}
            onClearLog={handleClearLog}
          />
          
          <AgentInterface
            onAgentResponse={(response) => {
              console.log('Sacred Agent says:', response);
            }}
          />
        </div>
        
        {/* Bottom Control Bar */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
          <motion.button
            onClick={handleToggleReflective}
            className={`px-4 py-2 rounded-lg border transition-all duration-300 ${
              reflective 
                ? 'bg-blue-500/20 border-blue-400/50 text-blue-400' 
                : 'bg-gray-700/20 border-gray-600/50 text-gray-400'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center space-x-2">
              <span>{reflective ? '👁️' : '🔮'}</span>
              <span className="text-sm font-mono">
                {reflective ? 'Reflective Mode' : 'Standard Mode'}
              </span>
            </span>
          </motion.button>
          
          <div className="bg-slate-800/80 backdrop-blur-lg rounded-lg border border-purple-500/30 px-4 py-2">
            <span className="text-purple-400 font-mono text-sm">{bloomID}</span>
            <span className="text-gray-400 text-xs ml-2">Active Bloom</span>
          </div>
        </div>
      </div>

      {/* Mobile Modal Overlays */}
      {activeTab && (
        <MobileModal 
          activeTab={activeTab}
          onClose={() => setActiveTab(null)}
          chant={chant}
          onChantChange={setChant}
          onInvoke={handleInvocation}
          ritualSessions={ritualSessions}
          onRecastSession={handleRecastSession}
          onClearLog={handleClearLog}
        />
      )}
    </div>
  );
}
