import { motion, AnimatePresence } from 'framer-motion';
import { CodeIssue, ScanStats } from '@/types/glyph';

interface StateScannerProps {
  issues: CodeIssue[];
  stats: ScanStats;
  isScanning: boolean;
  scanProgress: number;
}

export function StateScanner({ issues, stats, isScanning, scanProgress }: StateScannerProps) {
  const getIssueIcon = (type: CodeIssue['type']) => {
    switch (type) {
      case 'unused': return '⚠️';
      case 'hidden': return '👁️';
      case 'debug': return '🐛';
      default: return '❓';
    }
  };

  const getIssueColor = (type: CodeIssue['type']) => {
    switch (type) {
      case 'unused': return 'text-red-400 border-red-400/30 bg-red-500/10';
      case 'hidden': return 'text-yellow-400 border-yellow-400/30 bg-yellow-500/10';
      case 'debug': return 'text-blue-400 border-blue-400/30 bg-blue-500/10';
      default: return 'text-gray-400 border-gray-400/30 bg-gray-500/10';
    }
  };

  return (
    <motion.div 
      className="absolute right-6 top-1/2 transform -translate-y-1/2 w-96 bg-slate-800/80 backdrop-blur-lg rounded-lg border border-purple-500/30 p-6"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
      style={{
        animation: "float 6s ease-in-out infinite 0.5s"
      }}
    >
      <div className="mb-6">
        <h3 className="text-purple-400 font-semibold mb-4 flex items-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mr-2"
          >
            🔍
          </motion.div>
          Sacred State Scanner
        </h3>
        
        {/* Scan Status */}
        <div className="mb-4 p-3 bg-gray-800/50 rounded-lg border border-green-400/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-400 text-sm">
              {isScanning ? 'Active Scan' : 'Scan Complete'}
            </span>
            <div className="flex space-x-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-green-400 rounded-full"
                  animate={{ 
                    opacity: isScanning ? [0.3, 1, 0.3] : 0.3,
                    scale: isScanning ? [1, 1.2, 1] : 1
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: isScanning ? Infinity : 0,
                    delay: i * 0.2
                  }}
                />
              ))}
            </div>
          </div>
          <div className="relative h-1 bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent via-green-400 to-transparent"
              animate={{ 
                x: isScanning ? ['-100%', '100%'] : '0%',
                opacity: isScanning ? [0, 1, 0] : 0
              }}
              transition={{
                duration: 2,
                repeat: isScanning ? Infinity : 0,
                ease: "easeInOut"
              }}
              style={{ width: '50%' }}
            />
            {scanProgress > 0 && (
              <motion.div
                className="absolute top-0 left-0 h-full bg-green-400/50"
                initial={{ width: 0 }}
                animate={{ width: `${scanProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            )}
          </div>
        </div>
        
        {/* Detected Issues */}
        <div className="space-y-3 max-h-64 overflow-y-auto">
          <AnimatePresence>
            {issues.map((issue, index) => (
              <motion.div
                key={issue.id}
                className={`p-3 rounded-lg code-highlight border ${getIssueColor(issue.type)}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="font-mono text-sm">
                      {issue.functionName}()
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {issue.filePath}:{issue.lineNumber}
                    </div>
                  </div>
                  <span className="text-lg">
                    {getIssueIcon(issue.type)}
                  </span>
                </div>
                <div className="mt-2 text-xs text-gray-300">
                  {issue.description}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {issues.length === 0 && !isScanning && (
            <motion.div
              className="p-6 text-center text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="text-2xl mb-2">✨</div>
              <div>No issues detected</div>
            </motion.div>
          )}
        </div>
        
        {/* Scan Statistics */}
        <motion.div 
          className="mt-6 grid grid-cols-3 gap-3 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="p-3 bg-gray-800/50 rounded-lg">
            <motion.div 
              className="text-2xl font-bold text-red-400"
              animate={{ scale: stats.unusedCount > 0 ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {stats.unusedCount}
            </motion.div>
            <div className="text-xs text-gray-400">Unused</div>
          </div>
          <div className="p-3 bg-gray-800/50 rounded-lg">
            <motion.div 
              className="text-2xl font-bold text-yellow-400"
              animate={{ scale: stats.hiddenCount > 0 ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
            >
              {stats.hiddenCount}
            </motion.div>
            <div className="text-xs text-gray-400">Hidden</div>
          </div>
          <div className="p-3 bg-gray-800/50 rounded-lg">
            <motion.div 
              className="text-2xl font-bold text-blue-400"
              animate={{ scale: stats.debugCount > 0 ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
            >
              {stats.debugCount}
            </motion.div>
            <div className="text-xs text-gray-400">Debug</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
