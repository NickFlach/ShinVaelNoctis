import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChantEffect, GlyphCanvasState, GhostMarker } from '@/types/glyph';

interface GlyphCanvasProps {
  bloomID: string;
  chantEffect: ChantEffect;
  reflective: boolean;
  className?: string;
}

export function GlyphCanvas({ bloomID, chantEffect, reflective, className = '' }: GlyphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [canvasState, setCanvasState] = useState<GlyphCanvasState>({
    spiralAngle: 0,
    bloomRadius: 50,
    glowIntensity: 1,
    color: chantEffect.color,
    spiralSpeed: chantEffect.spiralSpeed,
    reflectiveMarkers: []
  });

  // Generate ghost markers for reflective mode
  useEffect(() => {
    if (reflective) {
      const markers: GhostMarker[] = [];
      for (let i = 0; i < 8; i++) {
        markers.push({
          id: `ghost-${i}`,
          x: 200 + Math.cos(i * Math.PI / 4) * (100 + Math.random() * 50),
          y: 200 + Math.sin(i * Math.PI / 4) * (100 + Math.random() * 50),
          opacity: 0.3 + Math.random() * 0.4,
          symbol: ['ƒ', '⟨⟩', '{}', '[]', '()', '∞'][Math.floor(Math.random() * 6)],
          type: ['code', 'function', 'variable'][Math.floor(Math.random() * 3)] as 'code' | 'function' | 'variable'
        });
      }
      setCanvasState(prev => ({ ...prev, reflectiveMarkers: markers }));
    } else {
      setCanvasState(prev => ({ ...prev, reflectiveMarkers: [] }));
    }
  }, [reflective]);

  // Update canvas state when chant effect changes
  useEffect(() => {
    setCanvasState(prev => ({
      ...prev,
      color: chantEffect.color,
      spiralSpeed: chantEffect.spiralSpeed,
      bloomRadius: 50 * chantEffect.bloomSize,
      glowIntensity: chantEffect.intensity
    }));
  }, [chantEffect]);

  // Canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const time = Date.now() * 0.001;

      // Update spiral angle
      setCanvasState(prev => ({
        ...prev,
        spiralAngle: prev.spiralAngle + prev.spiralSpeed * 0.02
      }));

      // Draw main spiral bloom
      drawSpiralBloom(ctx, centerX, centerY, canvasState, time);
      
      // Draw ghost markers in reflective mode
      if (reflective && canvasState.reflectiveMarkers.length > 0) {
        drawGhostMarkers(ctx, canvasState.reflectiveMarkers, time);
      }

      // Draw bloom ID
      drawBloomID(ctx, centerX, centerY - 120, bloomID, canvasState.color);

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [canvasState, reflective, bloomID]);

  return (
    <motion.div 
      className={`relative ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="w-full h-full"
        style={{
          filter: `drop-shadow(0 0 ${chantEffect.glowRadius}px ${chantEffect.color})`
        }}
      />
      
      {/* Chant effect description overlay */}
      <motion.div 
        className="absolute bottom-4 left-4 right-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="bg-black/50 backdrop-blur-sm rounded px-3 py-1">
          <div className="text-xs text-gray-300 font-mono">{chantEffect.name}</div>
          <div className="text-xs text-gray-400 mt-1">{chantEffect.description}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function drawSpiralBloom(
  ctx: CanvasRenderingContext2D, 
  centerX: number, 
  centerY: number, 
  state: GlyphCanvasState,
  time: number
) {
  const { spiralAngle, bloomRadius, glowIntensity, color } = state;
  
  // Create gradient for glow effect
  const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, bloomRadius * 2);
  
  // Convert hex to rgba for proper canvas support
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };
  
  gradient.addColorStop(0, hexToRgba(color, glowIntensity));
  gradient.addColorStop(0.5, hexToRgba(color, 0.25));
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  // Draw outer glow
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(centerX, centerY, bloomRadius * 2, 0, Math.PI * 2);
  ctx.fill();

  // Draw spiral pattern
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.globalAlpha = glowIntensity;

  // Main spiral arms
  for (let arm = 0; arm < 3; arm++) {
    ctx.beginPath();
    const armOffset = (arm * Math.PI * 2) / 3;
    
    for (let i = 0; i < 100; i++) {
      const angle = spiralAngle + (i * 0.1) + armOffset;
      const radius = (i * bloomRadius) / 100;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // Draw interlocked loops (Voynich style)
  ctx.lineWidth = 3;
  ctx.globalAlpha = glowIntensity * 0.8;
  
  // Loop 1
  ctx.beginPath();
  ctx.arc(centerX - bloomRadius * 0.3, centerY, bloomRadius * 0.4, 0, Math.PI * 2);
  ctx.stroke();
  
  // Loop 2
  ctx.beginPath();
  ctx.arc(centerX + bloomRadius * 0.3, centerY, bloomRadius * 0.4, 0, Math.PI * 2);
  ctx.stroke();

  // Central node
  ctx.fillStyle = color;
  ctx.globalAlpha = glowIntensity;
  ctx.beginPath();
  ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 1;
}

function drawGhostMarkers(ctx: CanvasRenderingContext2D, markers: GhostMarker[], time: number) {
  markers.forEach((marker, index) => {
    const pulseOffset = time * 2 + index * 0.5;
    const pulse = Math.sin(pulseOffset) * 0.3 + 0.7;
    
    ctx.save();
    ctx.globalAlpha = marker.opacity * pulse;
    ctx.fillStyle = getMarkerColor(marker.type);
    ctx.font = '16px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Add slight floating motion
    const floatY = marker.y + Math.sin(time + index) * 3;
    
    ctx.fillText(marker.symbol, marker.x, floatY);
    ctx.restore();
  });
}

function drawBloomID(ctx: CanvasRenderingContext2D, x: number, y: number, bloomID: string, color: string) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.fillText(bloomID, x, y);
  ctx.restore();
}

function getMarkerColor(type: 'code' | 'function' | 'variable'): string {
  switch (type) {
    case 'code': return '#8B5CF6';
    case 'function': return '#F59E0B';
    case 'variable': return '#EF4444';
    default: return '#6B7280';
  }
}