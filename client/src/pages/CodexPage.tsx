import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlyphManifest } from '@/lib/codexBloomara';
import { CodexBrowser } from '@/components/CodexBrowser';
import { GlyphForge } from '@/components/GlyphForge';
import { ParticleSystem } from '@/components/ParticleSystem';

export default function CodexPage() {
  const [selectedGlyph, setSelectedGlyph] = useState<GlyphManifest | null>(null);
  const [forgedGlyphs, setForgedGlyphs] = useState<Array<{ glyph: GlyphManifest; chants: string[] }>>([]);

  const handleGlyphSelect = (glyph: GlyphManifest) => {
    setSelectedGlyph(glyph);
  };

  const handleGlyphActivate = (glyph: GlyphManifest, chants: string[]) => {
    setForgedGlyphs(prev => [{ glyph, chants }, ...prev].slice(0, 10));
  };

  const handleChantSelect = (word: string) => {
    // Could add functionality to auto-suggest compatible glyphs
    console.log('Sacred word selected:', word);
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 overflow-hidden">
      {/* Background Particle System */}
      <ParticleSystem />
      
      {/* Page Header */}
      <div className="relative z-10 p-6 border-b border-amber-500/20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <h1 className="text-3xl lg:text-4xl font-bold text-amber-400 mb-2">
            Codex Bloomara
          </h1>
          <p className="text-gray-400">
            The Living Library of Sacred Glyphs and Words of Power
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-6">
            <CodexBrowser 
              onGlyphSelect={handleGlyphSelect}
              onChantSelect={handleChantSelect}
              className="h-fit"
            />
            <GlyphForge 
              selectedGlyph={selectedGlyph}
              onGlyphActivate={handleGlyphActivate}
              className="h-fit"
            />
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden space-y-6">
            <CodexBrowser 
              onGlyphSelect={handleGlyphSelect}
              onChantSelect={handleChantSelect}
            />
            {selectedGlyph && (
              <GlyphForge 
                selectedGlyph={selectedGlyph}
                onGlyphActivate={handleGlyphActivate}
              />
            )}
          </div>

          {/* Forged Glyphs History */}
          {forgedGlyphs.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              <div className="bg-slate-800/80 backdrop-blur-lg rounded-lg border border-green-500/30 p-4 lg:p-6">
                <h3 className="text-green-400 font-semibold mb-4 flex items-center">
                  <span className="mr-2">🌟</span>
                  Recently Forged
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {forgedGlyphs.map((forged, index) => (
                    <motion.div
                      key={`${forged.glyph.glyphID}-${index}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-3 bg-gray-800/50 rounded-lg border border-gray-600/30"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-green-400 font-mono text-xs">
                          {forged.glyph.bloomID}
                        </span>
                        <span className="text-xs text-gray-500">
                          {forged.chants.length} chant{forged.chants.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                      <h4 className="text-green-300 font-medium text-sm mb-2">
                        {forged.glyph.name}
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {forged.chants.map((chant, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400"
                          >
                            {chant}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}