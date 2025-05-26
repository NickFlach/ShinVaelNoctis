import { motion } from 'framer-motion';

interface StatusIndicatorProps {
  bloomID: string;
  memoryUsage: number;
  isActive: boolean;
}

export function StatusIndicator({ bloomID, memoryUsage, isActive }: StatusIndicatorProps) {
  return (
    <motion.div 
      className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-800/80 backdrop-blur-lg rounded-full border border-purple-500/30 px-6 py-3 flex items-center space-x-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      {/* Performance Indicator */}
      <div className="flex items-center space-x-2">
        <motion.div
          className="w-2 h-2 bg-green-400 rounded-full"
          animate={{ 
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-xs text-gray-400">Performance: Optimal</span>
      </div>
      
      {/* Memory Usage */}
      <div className="flex items-center space-x-2">
        <div className="w-12 h-1 bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-green-400 to-yellow-500"
            initial={{ width: 0 }}
            animate={{ width: `${memoryUsage}%` }}
            transition={{ duration: 1, delay: 1.2 }}
          />
        </div>
        <span className="text-xs text-gray-400">{memoryUsage}% Memory</span>
      </div>
      
      {/* Active Bloom */}
      <div className="flex items-center space-x-2">
        <motion.span
          className="text-xs"
          animate={{ 
            textShadow: [
              "0 0 5px rgba(139, 92, 246, 0.5)",
              "0 0 10px rgba(139, 92, 246, 0.8)",
              "0 0 5px rgba(139, 92, 246, 0.5)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ✦
        </motion.span>
        <span className="text-xs text-purple-400 runic-text">
          Bloom {bloomID} {isActive ? 'Active' : 'Dormant'}
        </span>
      </div>
    </motion.div>
  );
}
