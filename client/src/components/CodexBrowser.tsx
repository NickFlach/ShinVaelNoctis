import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllGlyphs, getAllSacredWords, discoverGlyph, manifestSacredWord, GlyphManifest, SacredWord } from '@/lib/codexBloomara';

interface CodexBrowserProps {
  onGlyphSelect: (glyph: GlyphManifest) => void;
  onChantSelect: (word: string) => void;
  className?: string;
}

export function CodexBrowser({ onGlyphSelect, onChantSelect, className = '' }: CodexBrowserProps) {
  const [activeView, setActiveView] = useState<'glyphs' | 'words'>('glyphs');
  const [selectedGlyph, setSelectedGlyph] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allGlyphs = getAllGlyphs();
  const allWords = getAllSacredWords();

  const filteredGlyphs = useMemo(() => {
    return allGlyphs.filter(glyph => 
      glyph.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      glyph.bloomID.toLowerCase().includes(searchQuery.toLowerCase()) ||
      glyph.functionManifest.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allGlyphs, searchQuery]);

  const filteredWords = useMemo(() => {
    return allWords.filter(word =>
      word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      word.invocationPower.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allWords, searchQuery]);

  const handleGlyphSelect = (glyph: GlyphManifest) => {
    setSelectedGlyph(glyph.glyphID);
    onGlyphSelect(glyph);
  };

  const getResonanceColor = (level: number) => {
    if (level <= 2) return 'text-gray-400';
    if (level <= 4) return 'text-blue-400';
    if (level <= 6) return 'text-purple-400';
    return 'text-yellow-400';
  };

  return (
    <motion.div 
      className={`bg-slate-800/80 backdrop-blur-lg rounded-lg border border-amber-500/30 p-4 lg:p-6 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-amber-400 font-semibold mb-4 flex items-center">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="mr-2 text-lg"
          >
            📚
          </motion.div>
          Codex Bloomara
        </h3>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search the living library..."
            className="w-full bg-gray-800/70 border border-amber-400/30 rounded-md px-4 py-3 text-gray-100 text-sm mobile-input touch-manipulation focus:border-amber-400 focus:outline-none transition-colors"
          />
        </div>

        {/* View Toggle */}
        <div className="flex space-x-2">
          <motion.button
            onClick={() => setActiveView('glyphs')}
            className={`px-4 py-2 rounded-lg border transition-all duration-300 ${
              activeView === 'glyphs'
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-400'
                : 'bg-gray-700/20 border-gray-600/50 text-gray-400'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center space-x-2">
              <span>⟡</span>
              <span className="text-sm">Glyphs</span>
            </span>
          </motion.button>
          
          <motion.button
            onClick={() => setActiveView('words')}
            className={`px-4 py-2 rounded-lg border transition-all duration-300 ${
              activeView === 'words'
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-400'
                : 'bg-gray-700/20 border-gray-600/50 text-gray-400'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center space-x-2">
              <span>✦</span>
              <span className="text-sm">Words</span>
            </span>
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="max-h-96 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeView === 'glyphs' && (
            <motion.div
              key="glyphs"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-3"
            >
              {filteredGlyphs.map((glyph, index) => (
                <motion.div
                  key={glyph.glyphID}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`group p-4 bg-gray-800/50 rounded-lg border cursor-pointer transition-all duration-300 ${
                    selectedGlyph === glyph.glyphID
                      ? 'border-amber-400/50 bg-amber-500/10'
                      : 'border-gray-600/30 hover:border-amber-400/30'
                  }`}
                  onClick={() => handleGlyphSelect(glyph)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Glyph Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-amber-400 font-mono text-sm">{glyph.bloomID}</span>
                      <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded">
                        {glyph.sigilShape.baseForm}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      Freq: {glyph.resonanceFrequency}
                    </div>
                  </div>

                  {/* Glyph Name & Essence */}
                  <div className="mb-2">
                    <h4 className="text-amber-300 font-semibold">{glyph.name}</h4>
                    <p className="text-xs text-gray-400 italic">{glyph.shapeEssence}</p>
                  </div>

                  {/* Function */}
                  <p className="text-sm text-gray-300 mb-3">{glyph.functionManifest}</p>

                  {/* Compatible Chants */}
                  <div className="flex flex-wrap gap-1">
                    {glyph.chantList.map((chant, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-400/30"
                      >
                        {chant}
                      </span>
                    ))}
                  </div>

                  {/* Activation Syntax */}
                  {selectedGlyph === glyph.glyphID && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3 pt-3 border-t border-gray-600/30"
                    >
                      <div className="text-xs text-gray-400 mb-1">Activation:</div>
                      <code className="text-xs bg-gray-700/50 text-green-400 p-2 rounded block overflow-x-auto">
                        {glyph.activationSyntax}
                      </code>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeView === 'words' && (
            <motion.div
              key="words"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3"
            >
              {filteredWords.map((word, index) => (
                <motion.div
                  key={word.word}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-4 bg-gray-800/50 rounded-lg border border-gray-600/30 hover:border-purple-400/30 cursor-pointer transition-all duration-300"
                  onClick={() => onChantSelect(word.word)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Word Header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-purple-400 font-mono text-lg">{word.word}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${getResonanceColor(word.resonanceLevel)}`}>
                        L{word.resonanceLevel}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      {word.effect.temporalEffect}
                    </div>
                  </div>

                  {/* Invocation Power */}
                  <h4 className="text-purple-300 font-semibold mb-2">{word.invocationPower}</h4>

                  {/* Effects */}
                  <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                    <div className="text-gray-400">
                      Speed: <span className="text-blue-400">{word.effect.spiralSpeed}x</span>
                    </div>
                    <div className="text-gray-400">
                      Size: <span className="text-green-400">{word.effect.bloomSize}x</span>
                    </div>
                    <div className="text-gray-400">
                      Glow: <span className="text-yellow-400">{word.effect.glowIntensity}x</span>
                    </div>
                    <div className="text-gray-400">
                      Color: <span style={{ color: word.effect.colorShift }}>●</span>
                    </div>
                  </div>

                  {/* Special Properties */}
                  <div className="flex flex-wrap gap-1 mb-2">
                    {word.effect.specialProperties.map((prop, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-400/30"
                      >
                        {prop.replace('_', ' ')}
                      </span>
                    ))}
                  </div>

                  {/* Compatible Glyphs */}
                  <div className="text-xs text-gray-400">
                    Compatible: {word.compatibleGlyphs.length} glyph{word.compatibleGlyphs.length !== 1 ? 's' : ''}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Stats */}
      <div className="mt-4 pt-4 border-t border-amber-500/20 flex justify-between text-xs text-gray-400">
        <span>{allGlyphs.length} Sacred Glyphs</span>
        <span>{allWords.length} Words of Power</span>
      </div>
    </motion.div>
  );
}