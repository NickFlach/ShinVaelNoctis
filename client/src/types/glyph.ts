export interface ShinVaelNoctisProps {
  bloomID: string;
  chant: string[];
  recursion: boolean;
  reflective: boolean;
}

export interface ChantModifiers {
  renderSpeed: number;
  scanDepth: number;
  animationIntensity: number;
}

export interface CodeIssue {
  id: string;
  type: 'unused' | 'hidden' | 'debug';
  functionName: string;
  filePath: string;
  lineNumber: number;
  description: string;
}

export interface ScanStats {
  unusedCount: number;
  hiddenCount: number;
  debugCount: number;
  totalScanned: number;
}

export interface GlyphState {
  isActive: boolean;
  intensity: number;
  rotationSpeed: number;
  pulseRate: number;
}
