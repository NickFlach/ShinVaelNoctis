import { motion, AnimatePresence } from 'framer-motion';
import { ChantEffect, RitualSession } from '@/types/glyph';
import { ChantInvocator } from './ChantInvocator';
import { RitualLog } from './RitualLog';
import { AgentInterface } from './AgentInterface';

interface MobileModalProps {
  activeTab: 'chant' | 'ritual' | 'agent';
  onClose: () => void;
  chant: string[];
  onChantChange: (chant: string[]) => void;
  onInvoke: (effects: ChantEffect[]) => void;
  ritualSessions: RitualSession[];
  onRecastSession: (session: RitualSession) => void;
  onClearLog: () => void;
}

export function MobileModal({
  activeTab,
  onClose,
  chant,
  onChantChange,
  onInvoke,
  ritualSessions,
  onRecastSession,
  onClearLog
}: MobileModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute bottom-0 left-0 right-0 bg-slate-800/95 backdrop-blur-lg rounded-t-2xl border-t border-purple-500/30 max-h-[80vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between p-4 border-b border-purple-500/20">
            <div className="flex items-center space-x-2">
              <span className="text-lg">
                {activeTab === 'chant' && '⟡'}
                {activeTab === 'ritual' && '📜'}
                {activeTab === 'agent' && '🤖'}
              </span>
              <h3 className="text-purple-400 font-semibold capitalize">
                {activeTab === 'chant' && 'Chant Invocator'}
                {activeTab === 'ritual' && 'Ritual Archive'}
                {activeTab === 'agent' && 'Sacred Agent'}
              </h3>
            </div>
            <motion.button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200 transition-colors"
              whileTap={{ scale: 0.95 }}
            >
              ✕
            </motion.button>
          </div>

          {/* Modal Content */}
          <div className="overflow-y-auto max-h-[calc(80vh-80px)]">
            {activeTab === 'chant' && (
              <div className="p-4">
                <ChantInvocator
                  chant={chant}
                  onChantChange={onChantChange}
                  onInvoke={(effects) => {
                    onInvoke(effects);
                    onClose();
                  }}
                  className="w-full"
                />
              </div>
            )}

            {activeTab === 'ritual' && (
              <div className="p-4">
                <RitualLog
                  sessions={ritualSessions}
                  onRecastSession={(session) => {
                    onRecastSession(session);
                    onClose();
                  }}
                  onClearLog={onClearLog}
                  className="w-full"
                />
              </div>
            )}

            {activeTab === 'agent' && (
              <div className="p-4">
                <AgentInterface
                  onAgentResponse={(response) => {
                    console.log('Sacred Agent says:', response);
                  }}
                  className="w-full"
                />
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}