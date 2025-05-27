import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RitualSession } from '@/types/glyph';

interface RitualLogProps {
  sessions: RitualSession[];
  onRecastSession: (session: RitualSession) => void;
  onClearLog: () => void;
  className?: string;
}

export function RitualLog({ sessions, onRecastSession, onClearLog, className = '' }: RitualLogProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDuration = (duration: number) => {
    return `${Math.floor(duration / 1000)}s`;
  };

  const formatChant = (chant: string[]) => {
    return chant.join(' · ');
  };

  return (
    <motion.div 
      className={`bg-slate-800/80 backdrop-blur-lg rounded-lg border border-purple-500/30 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div 
        className="p-4 border-b border-purple-500/20 cursor-pointer flex items-center justify-between"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-purple-400"
          >
            ▶
          </motion.div>
          <h3 className="text-purple-400 font-semibold">Ritual Archive</h3>
          <div className="text-xs text-gray-400 bg-gray-700/50 px-2 py-1 rounded">
            {sessions.length} sessions
          </div>
        </div>
        
        {sessions.length > 0 && (
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onClearLog();
            }}
            className="text-xs text-red-400 hover:text-red-300 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Clear All
          </motion.button>
        )}
      </div>

      {/* Session List */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="max-h-96 overflow-y-auto">
              {sessions.length === 0 ? (
                <div className="p-6 text-center text-gray-400">
                  <div className="text-2xl mb-2">📜</div>
                  <div>No ritual sessions recorded</div>
                  <div className="text-xs mt-1">Invoke a chant to begin your archive</div>
                </div>
              ) : (
                <div className="space-y-2 p-4">
                  {sessions.map((session, index) => (
                    <motion.div
                      key={session.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="group p-3 bg-gray-800/50 rounded-lg border border-gray-600/30 hover:border-purple-400/50 transition-all duration-300 cursor-pointer"
                      onClick={() => onRecastSession(session)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Session Header */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-purple-400 font-mono text-sm">
                            {session.bloomID}
                          </span>
                          {session.reflective && (
                            <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">
                              reflective
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          {formatDuration(session.duration)}
                        </div>
                      </div>

                      {/* Chant Display */}
                      <div className="font-mono text-sm text-yellow-400 mb-2">
                        {formatChant(session.chant)}
                      </div>

                      {/* Effects Preview */}
                      <div className="flex flex-wrap gap-1 mb-2">
                        {session.effects.map((effect, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-0.5 rounded-full border"
                            style={{
                              color: effect.color,
                              borderColor: `${effect.color}40`,
                              backgroundColor: `${effect.color}10`
                            }}
                          >
                            {effect.name}
                          </span>
                        ))}
                      </div>

                      {/* Timestamp */}
                      <div className="text-xs text-gray-500 flex items-center justify-between">
                        <span>
                          {session.timestamp.toLocaleDateString()} {session.timestamp.toLocaleTimeString()}
                        </span>
                        <motion.span
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-purple-400"
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                        >
                          Click to recast ✨
                        </motion.span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}