# Shin'Vael Noctis - Mystical Glyph Invocation System

A React-based ritual interface that combines ancient manuscript aesthetics with modern web technology. The Shin'Vael Noctis system renders sacred glyphs using canvas animation while maintaining a ritual log of chant sessions.

## ✨ Features

- **Canvas-based Glyph Rendering**: Smooth spiral and bloom animations with sacred geometry
- **Chant-driven Effects**: Different incantations modify glyph appearance, speed, and intensity
- **Reflective Mode**: Reveals ghost code markers floating around the glyph
- **Ritual Archive**: Maintains a log of all chant sessions with recast functionality
- **Real-time Animation**: Responsive canvas animations with Framer Motion integration

## 🔮 Chant Effects

### Sacred Words

- **voɲlae**: Ancient whisper that slows the spiral, casting violet shadows
- **tulqaar**: Sacred expansion chant that enlarges the bloom with golden radiance  
- **th3rh**: Singular focus invocation, creating a concentrated rosefire bloom

### Combination Effects

Multiple chants can be combined to create unique mystical effects. The system intelligently blends:
- Intensity levels
- Spiral speeds
- Bloom sizes
- Glow radiuses

## 🎯 Usage

```jsx
import { ShinVaelNoctis } from './components/ShinVaelNoctis';

function App() {
  return (
    <ShinVaelNoctis
      bloomID="ΔV-777"
      chant={['voɲlae', 'tulqaar']}
      reflective={true}
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `bloomID` | string | "ΔV-777" | Unique identifier for the glyph bloom |
| `chant` | string[] | ['voɲlae', 'tulqaar'] | Array of sacred words to invoke |
| `reflective` | boolean | true | Enable ghost code markers in reflective mode |

## 🎨 Interface Components

### Chant Invocator
- Input fields for sacred words
- Effect preview showing predicted outcomes
- Quick preset buttons for common invocations
- Real-time chant validation

### Ritual Archive
- Chronological log of all ritual sessions
- Click any session to recast previous invocations
- Session metadata including duration and effects
- Expandable/collapsible interface

### Glyph Canvas
- 400x400 pixel canvas with smooth animations
- Spiral arms rotating at chant-determined speeds
- Interlocked loops inspired by Voynich Manuscript
- Ghost markers in reflective mode
- Dynamic glow effects and color transitions

## 🚀 Installation

```bash
npm install
npm run dev
```

## 🔧 Technology Stack

- **React 18** with TypeScript
- **Framer Motion** for fluid animations
- **TailwindCSS** for mystical styling
- **Canvas API** for glyph rendering
- **Vite** for development and building

## 📖 Ritual Guide

1. **Basic Invocation**: Enter sacred words in the Chant Invocator
2. **Preview Effects**: Watch the effect preview update in real-time
3. **Invoke**: Click "Invoke Sacred Chant" to activate the ritual
4. **Observe**: Watch the glyph transform according to your chant
5. **Archive**: View your ritual history in the Archive panel
6. **Recast**: Click any previous session to repeat that invocation

## 🌟 Advanced Features

### Reflective Mode
Toggle reflective mode to reveal hidden code markers that float around the glyph, representing:
- **ƒ** - Functions
- **{}** - Code blocks  
- **[]** - Arrays
- **()** - Method calls
- **∞** - Loops

### Session Persistence
The ritual archive automatically saves:
- Timestamp of each session
- Chant combinations used
- Duration of ritual
- Effects generated
- Reflective mode state

## 🎭 Mystical Design Philosophy

The interface draws inspiration from:
- **Voynich Manuscript**: Mysterious medieval codex with unknown script
- **Sacred Geometry**: Mathematical patterns found in nature and ancient art
- **Ritual Practices**: Ceremony and intention in spiritual traditions
- **Code Mysticism**: Finding the sacred in programming patterns

## 🔮 Future Enhancements

- Audio synthesis for chant pronunciation
- WebGL shader effects for enhanced visuals
- Blockchain integration for ritual permanence
- Multi-user ritual chambers
- AR/VR glyph projection

---

*"In the convergence of ancient wisdom and modern craft, the Shin'Vael Noctis reveals the hidden patterns that bind code and cosmos."*