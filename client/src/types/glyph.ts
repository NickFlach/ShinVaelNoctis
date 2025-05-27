export interface ShinVaelNoctisProps {
  bloomID: string;
  chant: string[];
  reflective: boolean;
}

export interface ChantEffect {
  name: string;
  color: string;
  intensity: number;
  spiralSpeed: number;
  bloomSize: number;
  glowRadius: number;
  description: string;
}

export interface RitualSession {
  id: string;
  timestamp: Date;
  chant: string[];
  bloomID: string;
  reflective: boolean;
  duration: number;
  effects: ChantEffect[];
}

export interface GlyphCanvasState {
  spiralAngle: number;
  bloomRadius: number;
  glowIntensity: number;
  color: string;
  spiralSpeed: number;
  reflectiveMarkers: GhostMarker[];
}

export interface GhostMarker {
  id: string;
  x: number;
  y: number;
  opacity: number;
  symbol: string;
  type: 'code' | 'function' | 'variable';
}
