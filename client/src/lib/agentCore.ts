export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface AgentCapability {
  name: string;
  description: string;
  execute: (input: string, context?: any) => Promise<string>;
}

export interface AgentSession {
  id: string;
  messages: AgentMessage[];
  capabilities: AgentCapability[];
  isActive: boolean;
  context: Record<string, any>;
}

export class SacredAgent {
  private sessions: Map<string, AgentSession> = new Map();
  private capabilities: Map<string, AgentCapability> = new Map();

  constructor() {
    this.initializeCapabilities();
  }

  private initializeCapabilities() {
    // Code Analysis Capability
    this.addCapability({
      name: 'code_analysis',
      description: 'Analyze code patterns and suggest mystical improvements',
      execute: async (input: string) => {
        const patterns = this.analyzeCodePatterns(input);
        return `Sacred analysis reveals: ${patterns.join(', ')}`;
      }
    });

    // Ritual Guidance Capability
    this.addCapability({
      name: 'ritual_guidance', 
      description: 'Provide guidance on chant combinations and mystical practices',
      execute: async (input: string) => {
        const guidance = this.generateRitualGuidance(input);
        return `The ancient wisdom suggests: ${guidance}`;
      }
    });

    // Glyph Interpretation Capability
    this.addCapability({
      name: 'glyph_interpretation',
      description: 'Interpret glyph states and recommend sacred adjustments',
      execute: async (input: string) => {
        const interpretation = this.interpretGlyph(input);
        return `The glyph speaks: ${interpretation}`;
      }
    });
  }

  addCapability(capability: AgentCapability) {
    this.capabilities.set(capability.name, capability);
  }

  createSession(sessionId?: string): string {
    const id = sessionId || `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const session: AgentSession = {
      id,
      messages: [],
      capabilities: Array.from(this.capabilities.values()),
      isActive: true,
      context: {}
    };
    this.sessions.set(id, session);
    return id;
  }

  async sendMessage(sessionId: string, content: string, role: 'user' | 'assistant' = 'user'): Promise<string> {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`Session ${sessionId} not found`);
    }

    const message: AgentMessage = {
      id: `msg-${Date.now()}`,
      role,
      content,
      timestamp: new Date()
    };

    session.messages.push(message);

    if (role === 'user') {
      const response = await this.processUserMessage(content, session);
      const responseMessage: AgentMessage = {
        id: `msg-${Date.now()}-response`,
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      session.messages.push(responseMessage);
      return response;
    }

    return content;
  }

  private async processUserMessage(content: string, session: AgentSession): Promise<string> {
    const lowercaseContent = content.toLowerCase();

    // Detect intent and route to appropriate capability
    if (lowercaseContent.includes('code') || lowercaseContent.includes('function') || lowercaseContent.includes('analyze')) {
      return await this.capabilities.get('code_analysis')?.execute(content) || 'Analysis capability not available';
    }

    if (lowercaseContent.includes('chant') || lowercaseContent.includes('ritual') || lowercaseContent.includes('guidance')) {
      return await this.capabilities.get('ritual_guidance')?.execute(content) || 'Ritual guidance not available';
    }

    if (lowercaseContent.includes('glyph') || lowercaseContent.includes('interpret') || lowercaseContent.includes('meaning')) {
      return await this.capabilities.get('glyph_interpretation')?.execute(content) || 'Glyph interpretation not available';
    }

    // Default mystical response
    return this.generateMysticalResponse(content);
  }

  private analyzeCodePatterns(input: string): string[] {
    const patterns = [];
    if (input.includes('function')) patterns.push('Function invocations detected');
    if (input.includes('async') || input.includes('await')) patterns.push('Asynchronous flow patterns');
    if (input.includes('useState') || input.includes('useEffect')) patterns.push('React state harmonics');
    if (input.includes('interface') || input.includes('type')) patterns.push('Type definition structures');
    
    return patterns.length > 0 ? patterns : ['Code essence flows cleanly'];
  }

  private generateRitualGuidance(input: string): string {
    const guidances = [
      'Begin with voɲlae for contemplative clarity',
      'Use tulqaar when seeking expansion of understanding', 
      'Invoke th3rh for focused problem resolution',
      'Combine chants during complex architectural decisions',
      'Activate reflective mode to reveal hidden patterns'
    ];

    return guidances[Math.floor(Math.random() * guidances.length)];
  }

  private interpretGlyph(input: string): string {
    const interpretations = [
      'The spiral speaks of iterative improvement',
      'Golden radiance indicates successful transformation',
      'Violet shadows suggest deep contemplation is needed',
      'The bloom expands with creative potential',
      'Sacred geometry aligns with your coding intentions'
    ];

    return interpretations[Math.floor(Math.random() * interpretations.length)];
  }

  private generateMysticalResponse(content: string): string {
    const responses = [
      'The ancient patterns resonate with your inquiry...',
      'Sacred wisdom flows through the digital realm...',
      'The cosmic code speaks in mysterious ways...',
      'Your words invoke the deeper mysteries of creation...',
      'The mystical arts reveal hidden truths in your request...'
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  }

  getSession(sessionId: string): AgentSession | undefined {
    return this.sessions.get(sessionId);
  }

  getAllSessions(): AgentSession[] {
    return Array.from(this.sessions.values());
  }

  endSession(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.isActive = false;
      return true;
    }
    return false;
  }
}

export const sacredAgent = new SacredAgent();