import { useState, useEffect, useCallback } from 'react';
import { CodeIssue, ScanStats, ChantModifiers } from '@/types/glyph';
import { codeScanner } from '@/lib/codeScanner';

export function useCodeAnalysis(chantModifiers: ChantModifiers) {
  const [issues, setIssues] = useState<CodeIssue[]>([]);
  const [stats, setStats] = useState<ScanStats>({
    unusedCount: 0,
    hiddenCount: 0,
    debugCount: 0,
    totalScanned: 0
  });
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const startScan = useCallback(async () => {
    setIsScanning(true);
    setScanProgress(0);
    
    try {
      // Update scan depth based on chant modifiers
      codeScanner.setScanDepth(chantModifiers.scanDepth);
      
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setScanProgress(prev => Math.min(prev + 10, 90));
      }, 200);
      
      const result = await codeScanner.scanCodebase(chantModifiers.scanDepth);
      
      clearInterval(progressInterval);
      setScanProgress(100);
      
      setIssues(result.issues);
      setStats(result.stats);
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setIsScanning(false);
      setTimeout(() => setScanProgress(0), 1000);
    }
  }, [chantModifiers.scanDepth]);

  const resetScan = useCallback(() => {
    setIssues([]);
    setStats({
      unusedCount: 0,
      hiddenCount: 0,
      debugCount: 0,
      totalScanned: 0
    });
    setScanProgress(0);
  }, []);

  // Auto-start scan when component mounts
  useEffect(() => {
    startScan();
  }, []);

  // Re-scan when chant modifiers change significantly
  useEffect(() => {
    if (chantModifiers.scanDepth > 0) {
      startScan();
    }
  }, [chantModifiers.scanDepth, startScan]);

  return {
    issues,
    stats,
    isScanning,
    scanProgress,
    startScan,
    resetScan
  };
}
