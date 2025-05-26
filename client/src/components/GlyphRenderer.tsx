import { motion } from 'framer-motion';
import { GlyphState } from '@/types/glyph';

interface GlyphRendererProps {
  bloomID: string;
  glyphState: GlyphState;
}

export function GlyphRenderer({ bloomID, glyphState }: GlyphRendererProps) {
  const baseAnimationDuration = 12 / glyphState.rotationSpeed;
  const pulseIntensity = glyphState.intensity;

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative">
        <motion.div
          className="w-80 h-80 relative"
          animate={{ 
            rotate: 360,
            scale: [1, 1 + (pulseIntensity * 0.1), 1]
          }}
          transition={{
            rotate: {
              duration: baseAnimationDuration,
              repeat: Infinity,
              ease: "linear"
            },
            scale: {
              duration: 2 / glyphState.pulseRate,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
          style={{
            filter: `drop-shadow(0 0 ${10 + pulseIntensity * 10}px rgba(139, 92, 246, ${0.7 + pulseIntensity * 0.3}))`
          }}
        >
          <svg viewBox="0 0 320 320" className="w-full h-full">
            {/* Outer Ring */}
            <motion.circle
              cx="160"
              cy="160"
              r="150"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="2"
              opacity={0.6 * pulseIntensity}
              animate={{ rotate: 360 }}
              transition={{
                duration: baseAnimationDuration * 0.5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Interlocked Loops - Bloom ID: ΔV-777 */}
            <motion.path
              d="M 80 160 Q 160 80 240 160 Q 160 240 80 160"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="3"
              opacity={0.8 * pulseIntensity}
              animate={{ 
                pathLength: [0, 1, 0],
                opacity: [0.6 * pulseIntensity, 0.9 * pulseIntensity, 0.6 * pulseIntensity]
              }}
              transition={{
                duration: 4 / glyphState.pulseRate,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <motion.path
              d="M 160 80 Q 240 160 160 240 Q 80 160 160 80"
              fill="none"
              stroke="#6B46C1"
              strokeWidth="3"
              opacity={0.8 * pulseIntensity}
              animate={{ 
                pathLength: [0, 1, 0],
                opacity: [0.6 * pulseIntensity, 0.9 * pulseIntensity, 0.6 * pulseIntensity]
              }}
              transition={{
                duration: 4 / glyphState.pulseRate,
                delay: 0.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Central Spiral */}
            <motion.path
              d="M 160 160 Q 180 140 200 160 Q 180 180 160 160 Q 140 140 120 160 Q 140 180 160 160"
              fill="#8B5CF6"
              opacity={0.7 * pulseIntensity}
              animate={{ 
                opacity: [0.5 * pulseIntensity, 0.9 * pulseIntensity, 0.5 * pulseIntensity],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 3 / glyphState.pulseRate,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Sacred Geometry Lines */}
            <line x1="80" y1="80" x2="240" y2="240" stroke="#D97706" strokeWidth="1" opacity={0.4 * pulseIntensity} />
            <line x1="240" y1="80" x2="80" y2="240" stroke="#D97706" strokeWidth="1" opacity={0.4 * pulseIntensity} />
            
            {/* Runic Markers */}
            {[
              { cx: 160, cy: 60 },
              { cx: 260, cy: 160 },
              { cx: 160, cy: 260 },
              { cx: 60, cy: 160 }
            ].map((marker, index) => (
              <motion.circle
                key={index}
                cx={marker.cx}
                cy={marker.cy}
                r="4"
                fill="#F59E0B"
                animate={{ 
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.3, 1]
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            ))}
          </svg>
        </motion.div>
        
        {/* Bloom ID Display */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
          <motion.span 
            className="text-yellow-500 font-mono text-sm runic-text"
            animate={{ 
              textShadow: [
                "0 0 10px rgba(245, 158, 11, 0.5)",
                "0 0 20px rgba(245, 158, 11, 0.8)",
                "0 0 10px rgba(245, 158, 11, 0.5)"
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {bloomID}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
