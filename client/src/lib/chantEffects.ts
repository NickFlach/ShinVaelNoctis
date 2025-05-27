import { ChantEffect } from '@/types/glyph';

export const CHANT_EFFECTS: Record<string, ChantEffect> = {
  'voɲlae': {
    name: 'voɲlae',
    color: '#8B5CF6', // violet
    intensity: 0.7,
    spiralSpeed: 0.5,
    bloomSize: 0.8,
    glowRadius: 15,
    description: 'Ancient whisper that slows the spiral, casting violet shadows'
  },
  'tulqaar': {
    name: 'tulqaar',
    color: '#F59E0B', // golden amber
    intensity: 1.2,
    spiralSpeed: 1.0,
    bloomSize: 1.4,
    glowRadius: 25,
    description: 'Sacred expansion chant that enlarges the bloom with golden radiance'
  },
  'th3rh': {
    name: 'th3rh',
    color: '#EF4444', // rosefire
    intensity: 1.0,
    spiralSpeed: 0.3,
    bloomSize: 0.6,
    glowRadius: 12,
    description: 'Singular focus invocation, creating a concentrated rosefire bloom'
  }
};

export function parseChantEffects(chantWords: string[]): ChantEffect[] {
  const effects: ChantEffect[] = [];
  
  chantWords.forEach(word => {
    const normalizedWord = word.toLowerCase().trim();
    if (CHANT_EFFECTS[normalizedWord]) {
      effects.push(CHANT_EFFECTS[normalizedWord]);
    }
  });
  
  // If no recognized chants, return a default mystical effect
  if (effects.length === 0) {
    effects.push({
      name: 'unknown',
      color: '#6B7280', // neutral gray
      intensity: 0.8,
      spiralSpeed: 0.8,
      bloomSize: 1.0,
      glowRadius: 10,
      description: 'Unknown incantation with subtle mystical properties'
    });
  }
  
  return effects;
}

export function combineChantEffects(effects: ChantEffect[]): ChantEffect {
  if (effects.length === 0) {
    return CHANT_EFFECTS['voɲlae']; // default
  }
  
  if (effects.length === 1) {
    return effects[0];
  }
  
  // Combine multiple effects
  const combined: ChantEffect = {
    name: effects.map(e => e.name).join('·'),
    color: effects[0].color, // Primary color from first effect
    intensity: Math.max(...effects.map(e => e.intensity)),
    spiralSpeed: effects.reduce((acc, e) => acc * e.spiralSpeed, 1),
    bloomSize: effects.reduce((acc, e) => acc * e.bloomSize, 1),
    glowRadius: Math.max(...effects.map(e => e.glowRadius)),
    description: `Combined invocation: ${effects.map(e => e.description).join(' + ')}`
  };
  
  return combined;
}