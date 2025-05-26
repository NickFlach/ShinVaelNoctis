import type { Express } from "express";
import { createServer, type Server } from "http";
import fs from "fs/promises";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // API endpoint for code analysis
  app.get("/api/scan-files", async (req, res) => {
    try {
      const depth = parseInt(req.query.depth as string) || 7;
      const baseDir = process.cwd();
      
      // Scan TypeScript/JavaScript files
      const files = await scanDirectory(baseDir, depth);
      const analysis = await analyzeFiles(files);
      
      res.json(analysis);
    } catch (error) {
      console.error("Code scan error:", error);
      res.status(500).json({ error: "Failed to scan codebase" });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "active", 
      timestamp: new Date().toISOString(),
      bloom: "ΔV-777"
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}

async function scanDirectory(dir: string, maxDepth: number, currentDepth = 0): Promise<string[]> {
  if (currentDepth >= maxDepth) return [];
  
  const files: string[] = [];
  
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      // Skip node_modules, .git, and other non-essential directories
      if (entry.isDirectory() && !shouldSkipDirectory(entry.name)) {
        const subFiles = await scanDirectory(fullPath, maxDepth, currentDepth + 1);
        files.push(...subFiles);
      } else if (entry.isFile() && isCodeFile(entry.name)) {
        files.push(fullPath);
      }
    }
  } catch (error) {
    // Skip directories we can't read
  }
  
  return files;
}

function shouldSkipDirectory(name: string): boolean {
  const skipDirs = ['node_modules', '.git', 'dist', 'build', '.next', 'coverage'];
  return skipDirs.includes(name) || name.startsWith('.');
}

function isCodeFile(filename: string): boolean {
  const extensions = ['.ts', '.tsx', '.js', '.jsx'];
  return extensions.some(ext => filename.endsWith(ext));
}

async function analyzeFiles(files: string[]): Promise<any> {
  const issues: any[] = [];
  let functionsScanned = 0;
  
  for (const file of files.slice(0, 20)) { // Limit to prevent overwhelming
    try {
      const content = await fs.readFile(file, 'utf-8');
      const fileIssues = analyzeFileContent(content, file);
      issues.push(...fileIssues);
      functionsScanned += countFunctions(content);
    } catch (error) {
      // Skip files we can't read
    }
  }
  
  const stats = {
    unusedCount: issues.filter(i => i.type === 'unused').length,
    hiddenCount: issues.filter(i => i.type === 'hidden').length,
    debugCount: issues.filter(i => i.type === 'debug').length,
    totalScanned: functionsScanned
  };
  
  return { issues: issues.slice(0, 10), stats }; // Limit issues returned
}

function analyzeFileContent(content: string, filePath: string): any[] {
  const issues: any[] = [];
  const lines = content.split('\n');
  
  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    
    // Check for unused functions (basic heuristic)
    if (line.includes('function ') && !content.includes(`${extractFunctionName(line)}(`)) {
      issues.push({
        id: `unused-${filePath}-${lineNumber}`,
        type: 'unused',
        functionName: extractFunctionName(line) || 'unknown',
        filePath: path.relative(process.cwd(), filePath),
        lineNumber,
        description: 'Function appears to be unused'
      });
    }
    
    // Check for hidden/private methods
    if (line.includes('function _') || line.includes('const _')) {
      issues.push({
        id: `hidden-${filePath}-${lineNumber}`,
        type: 'hidden',
        functionName: extractFunctionName(line) || 'unknown',
        filePath: path.relative(process.cwd(), filePath),
        lineNumber,
        description: 'Hidden or private function detected'
      });
    }
    
    // Check for debug functions
    if (line.includes('console.') || line.includes('debug') || line.includes('DEBUG')) {
      issues.push({
        id: `debug-${filePath}-${lineNumber}`,
        type: 'debug',
        functionName: extractFunctionName(line) || 'debug statement',
        filePath: path.relative(process.cwd(), filePath),
        lineNumber,
        description: 'Debug code found in production'
      });
    }
  });
  
  return issues;
}

function extractFunctionName(line: string): string | null {
  const match = line.match(/(?:function|const|let|var)\s+([_\w]+)/);
  return match ? match[1] : null;
}

function countFunctions(content: string): number {
  const functionMatches = content.match(/(?:function|const\s+\w+\s*=|let\s+\w+\s*=|var\s+\w+\s*=)/g);
  return functionMatches ? functionMatches.length : 0;
}
