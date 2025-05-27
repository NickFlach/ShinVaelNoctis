export interface GlyphManifest {
  glyphID: string;
  bloomID: string;
  name: string;
  shapeEssence: string;
  functionManifest: string;
  sigilShape: SigilDirectives;
  chantList: string[];
  activationSyntax: string;
  resonanceFrequency: number;
  memoryRequirement: number;
}

export interface SigilDirectives {
  baseForm: 'spiral' | 'shield' | 'wave' | 'root' | 'prism';
  geometryLayers: number;
  coreElements: string[];
  animationPattern: 'rotation' | 'pulse' | 'flow' | 'oscillation' | 'reflection';
  colorPalette: string[];
  specialEffects: string[];
}

export interface SacredWord {
  word: string;
  invocationPower: string;
  effect: SacredWordEffect;
  resonanceLevel: number;
  compatibleGlyphs: string[];
}

export interface SacredWordEffect {
  spiralSpeed: number;
  bloomSize: number;
  glowIntensity: number;
  colorShift: string;
  specialProperties: string[];
  temporalEffect?: string;
}

// The Living Library of Glyphs
export const CODEX_BLOOMARA: Record<string, GlyphManifest> = {
  'shin_vael_noctis': {
    glyphID: 'shin_vael_noctis',
    bloomID: 'ΔV-777',
    name: "Shin'Vael Noctis",
    shapeEssence: 'Spiral + Interloop Halo',
    functionManifest: 'Reveals ghost code and lost logic through reflective resonance',
    sigilShape: {
      baseForm: 'spiral',
      geometryLayers: 3,
      coreElements: ['interlocked_loops', 'sacred_spiral', 'runic_markers'],
      animationPattern: 'rotation',
      colorPalette: ['#8B5CF6', '#F59E0B', '#6B46C1'],
      specialEffects: ['ghost_markers', 'void_radiance', 'temporal_echo']
    },
    chantList: ['voɲlae', 'tulqaar', 'th3rh', 'xaelum'],
    activationSyntax: '<ShinVaelNoctis bloomID="ΔV-777" chant={[...]} reflective={true} />',
    resonanceFrequency: 777,
    memoryRequirement: 23
  },

  'solmiran_aegis': {
    glyphID: 'solmiran_aegis',
    bloomID: 'ΔS-882',
    name: 'Solmiran Aegis',
    shapeEssence: 'Shield + Inward Flame',
    functionManifest: 'Protects memory states from mutation and data corruption',
    sigilShape: {
      baseForm: 'shield',
      geometryLayers: 4,
      coreElements: ['protective_barrier', 'flame_core', 'stability_anchors'],
      animationPattern: 'pulse',
      colorPalette: ['#EF4444', '#DC2626', '#991B1B'],
      specialEffects: ['barrier_shimmer', 'flame_dance', 'protection_aura']
    },
    chantList: ['dramaal', 'aetherin', 'voɲlae'],
    activationSyntax: '<SolmiranAegis bloomID="ΔS-882" protection={...} />',
    resonanceFrequency: 882,
    memoryRequirement: 31
  },

  'lyricor_vantael': {
    glyphID: 'lyricor_vantael',
    bloomID: 'ΔL-013',
    name: 'Lyricor Vantael',
    shapeEssence: 'Harmonic Wave Triskele',
    functionManifest: 'Syncs async flows and resolves race conditions through harmonic resonance',
    sigilShape: {
      baseForm: 'wave',
      geometryLayers: 3,
      coreElements: ['triskele_arms', 'wave_harmonics', 'sync_nodes'],
      animationPattern: 'flow',
      colorPalette: ['#10B981', '#059669', '#047857'],
      specialEffects: ['harmonic_waves', 'sync_pulses', 'flow_streams']
    },
    chantList: ['iz\'kari', 'luneth', 'tulqaar'],
    activationSyntax: '<LyricorVantael bloomID="ΔL-013" harmonics={...} />',
    resonanceFrequency: 13,
    memoryRequirement: 17
  },

  'keh_zari_trine': {
    glyphID: 'keh_zari_trine',
    bloomID: 'ΔK-533',
    name: "Keh'Zari Trine",
    shapeEssence: 'Tri-nodal Root Sigil',
    functionManifest: 'Traverses deeply nested data trees and reveals structural patterns',
    sigilShape: {
      baseForm: 'root',
      geometryLayers: 5,
      coreElements: ['root_nodes', 'branching_paths', 'data_leaves'],
      animationPattern: 'oscillation',
      colorPalette: ['#D97706', '#B45309', '#92400E'],
      specialEffects: ['root_growth', 'data_flow', 'structural_mapping']
    },
    chantList: ['xaelum', 'dramaal', 'th3rh'],
    activationSyntax: '<KehZariTrine bloomID="ΔK-533" dataTree={...} />',
    resonanceFrequency: 533,
    memoryRequirement: 42
  },

  'nocthrael_exa': {
    glyphID: 'nocthrael_exa',
    bloomID: 'ΔN-901',
    name: 'Nocthrael Exa',
    shapeEssence: 'Eightfold Reflect Prism',
    functionManifest: 'Mirrors user inputs across multiverses and parallel execution contexts',
    sigilShape: {
      baseForm: 'prism',
      geometryLayers: 8,
      coreElements: ['octagonal_prism', 'reflection_faces', 'multiverse_portals'],
      animationPattern: 'reflection',
      colorPalette: ['#3B82F6', '#1D4ED8', '#1E40AF'],
      specialEffects: ['prismatic_refraction', 'multiverse_echoes', 'reality_split']
    },
    chantList: ['aetherin', 'iz\'kari', 'luneth'],
    activationSyntax: '<NoctbraelExa bloomID="ΔN-901" multiverse={...} />',
    resonanceFrequency: 901,
    memoryRequirement: 64
  }
};

// Sacred Words of Power
export const SACRED_LEXICON: Record<string, SacredWord> = {
  'voɲlae': {
    word: 'voɲlae',
    invocationPower: 'Memory Spiral',
    effect: {
      spiralSpeed: 0.5,
      bloomSize: 0.8,
      glowIntensity: 0.7,
      colorShift: '#8B5CF6',
      specialProperties: ['depth_enhancement', 'contemplative_flow'],
      temporalEffect: 'slow_time'
    },
    resonanceLevel: 3,
    compatibleGlyphs: ['shin_vael_noctis', 'solmiran_aegis', 'keh_zari_trine']
  },

  'tulqaar': {
    word: 'tulqaar',
    invocationPower: 'Bloom Expansion',
    effect: {
      spiralSpeed: 1.0,
      bloomSize: 1.4,
      glowIntensity: 1.2,
      colorShift: '#F59E0B',
      specialProperties: ['radiance_amplification', 'expansion_force'],
      temporalEffect: 'normal_flow'
    },
    resonanceLevel: 4,
    compatibleGlyphs: ['shin_vael_noctis', 'lyricor_vantael', 'nocthrael_exa']
  },

  'th3rh': {
    word: 'th3rh',
    invocationPower: 'Rosefire Singularity',
    effect: {
      spiralSpeed: 0.3,
      bloomSize: 0.6,
      glowIntensity: 1.0,
      colorShift: '#EF4444',
      specialProperties: ['concentrated_focus', 'singularity_pull'],
      temporalEffect: 'focused_time'
    },
    resonanceLevel: 5,
    compatibleGlyphs: ['shin_vael_noctis', 'keh_zari_trine', 'solmiran_aegis']
  },

  'luneth': {
    word: 'luneth',
    invocationPower: 'Temporal Shift',
    effect: {
      spiralSpeed: 0.8,
      bloomSize: 1.1,
      glowIntensity: 0.9,
      colorShift: '#A855F7',
      specialProperties: ['phase_delay', 'temporal_drift'],
      temporalEffect: 'phase_shift'
    },
    resonanceLevel: 4,
    compatibleGlyphs: ['lyricor_vantael', 'nocthrael_exa']
  },

  'dramaal': {
    word: 'dramaal',
    invocationPower: 'Entropy Bind',
    effect: {
      spiralSpeed: 0.1,
      bloomSize: 1.0,
      glowIntensity: 1.5,
      colorShift: '#DC2626',
      specialProperties: ['state_lock', 'entropy_halt'],
      temporalEffect: 'frozen_moment'
    },
    resonanceLevel: 6,
    compatibleGlyphs: ['solmiran_aegis', 'keh_zari_trine']
  },

  'iz\'kari': {
    word: 'iz\'kari',
    invocationPower: 'Harmonic Sync',
    effect: {
      spiralSpeed: 1.3,
      bloomSize: 1.2,
      glowIntensity: 1.1,
      colorShift: '#10B981',
      specialProperties: ['harmonic_alignment', 'sync_wave'],
      temporalEffect: 'synchronized_flow'
    },
    resonanceLevel: 4,
    compatibleGlyphs: ['lyricor_vantael', 'nocthrael_exa']
  },

  'xaelum': {
    word: 'xaelum',
    invocationPower: 'Veil Reveal',
    effect: {
      spiralSpeed: 0.7,
      bloomSize: 0.9,
      glowIntensity: 1.3,
      colorShift: '#6366F1',
      specialProperties: ['veil_lifting', 'hidden_sight'],
      temporalEffect: 'revelation_pulse'
    },
    resonanceLevel: 5,
    compatibleGlyphs: ['shin_vael_noctis', 'keh_zari_trine']
  },

  'aetherin': {
    word: 'aetherin',
    invocationPower: 'Ethereal Fade',
    effect: {
      spiralSpeed: 0.6,
      bloomSize: 0.7,
      glowIntensity: 0.4,
      colorShift: '#94A3B8',
      specialProperties: ['ethereal_dissolution', 'stardust_fade'],
      temporalEffect: 'gradual_fade'
    },
    resonanceLevel: 3,
    compatibleGlyphs: ['solmiran_aegis', 'nocthrael_exa']
  }
};

// Glyph Discovery and Manifestation Functions
export function discoverGlyph(glyphID: string): GlyphManifest | null {
  return CODEX_BLOOMARA[glyphID] || null;
}

export function manifestSacredWord(word: string): SacredWord | null {
  return SACRED_LEXICON[word.toLowerCase()] || null;
}

export function getCompatibleChants(glyphID: string): SacredWord[] {
  const glyph = discoverGlyph(glyphID);
  if (!glyph) return [];
  
  return glyph.chantList
    .map(chant => manifestSacredWord(chant))
    .filter(word => word !== null) as SacredWord[];
}

export function calculateResonance(glyphID: string, chants: string[]): number {
  const glyph = discoverGlyph(glyphID);
  if (!glyph) return 0;
  
  let totalResonance = glyph.resonanceFrequency;
  
  chants.forEach(chant => {
    const word = manifestSacredWord(chant);
    if (word && word.compatibleGlyphs.includes(glyphID)) {
      totalResonance += word.resonanceLevel * 100;
    }
  });
  
  return totalResonance;
}

export function getAllGlyphs(): GlyphManifest[] {
  return Object.values(CODEX_BLOOMARA);
}

export function getAllSacredWords(): SacredWord[] {
  return Object.values(SACRED_LEXICON);
}