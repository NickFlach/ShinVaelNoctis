import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sacredAgent, AgentMessage } from '@/lib/agentCore';

interface AgentInterfaceProps {
  className?: string;
  onAgentResponse?: (message: string) => void;
}

export function AgentInterface({ className = '', onAgentResponse }: AgentInterfaceProps) {
  const [sessionId, setSessionId] = useState<string>('');
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create a new agent session
    const newSessionId = sacredAgent.createSession();
    setSessionId(newSessionId);
    
    // Add welcome message
    const welcomeMessage: AgentMessage = {
      id: 'welcome',
      role: 'assistant',
      content: 'Greetings, seeker of digital wisdom. I am your Sacred Agent, here to guide you through the mystical arts of code and ritual. Ask me about chants, glyph interpretations, or code analysis.',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isProcessing) return;

    setIsProcessing(true);
    const userInput = inputValue.trim();
    setInputValue('');

    try {
      const response = await sacredAgent.sendMessage(sessionId, userInput);
      const session = sacredAgent.getSession(sessionId);
      
      if (session) {
        setMessages([...session.messages]);
        onAgentResponse?.(response);
      }
    } catch (error) {
      console.error('Agent communication error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <motion.div 
      className={`bg-slate-800/80 backdrop-blur-lg rounded-lg border border-blue-500/30 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div 
        className="p-4 border-b border-blue-500/20 cursor-pointer flex items-center justify-between"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <motion.div
            animate={{ 
              rotate: isExpanded ? 90 : 0,
              scale: [1, 1.2, 1]
            }}
            transition={{
              rotate: { duration: 0.3 },
              scale: { duration: 2, repeat: Infinity }
            }}
            className="text-blue-400"
          >
            🤖
          </motion.div>
          <h3 className="text-blue-400 font-semibold">Sacred Agent</h3>
          <div className="text-xs text-gray-400 bg-gray-700/50 px-2 py-1 rounded">
            AI Oracle
          </div>
        </div>
        
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-blue-400"
        >
          ▼
        </motion.div>
      </div>

      {/* Chat Interface */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-blue-500/20 text-blue-100 border border-blue-400/30'
                        : 'bg-gray-700/50 text-gray-100 border border-gray-600/30'
                    }`}
                  >
                    <div className="text-sm">{message.content}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-gray-700/50 text-gray-100 border border-gray-600/30 px-4 py-2 rounded-lg">
                    <motion.div 
                      className="flex space-x-1"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <span>Sacred wisdom flows</span>
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: 0 }}
                      >.</motion.span>
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                      >.</motion.span>
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: 0.4 }}
                      >.</motion.span>
                    </motion.div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-blue-500/20">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about chants, glyphs, or code wisdom..."
                  className="flex-1 bg-gray-800/70 border border-blue-400/30 rounded-md px-3 py-2 text-gray-100 text-sm focus:border-blue-400 focus:outline-none transition-colors"
                  disabled={isProcessing}
                />
                <motion.button
                  onClick={handleSendMessage}
                  disabled={isProcessing || !inputValue.trim()}
                  className="bg-blue-500/20 hover:bg-blue-500/30 disabled:bg-gray-700/20 border border-blue-400/30 disabled:border-gray-600/30 text-blue-400 disabled:text-gray-500 px-4 py-2 rounded-md transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm">Send</span>
                </motion.button>
              </div>
              
              {/* Quick Actions */}
              <div className="mt-2 flex flex-wrap gap-1">
                {[
                  'Analyze my code',
                  'Guide my ritual',
                  'Interpret the glyph',
                  'Chant suggestions'
                ].map((action, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setInputValue(action)}
                    className="text-xs bg-gray-700/30 hover:bg-gray-600/50 text-gray-300 px-2 py-1 rounded border border-gray-600/20 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {action}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}