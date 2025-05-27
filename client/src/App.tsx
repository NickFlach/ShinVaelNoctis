import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ShinVaelNoctis } from "@/components/ShinVaelNoctis";
import CodexPage from "@/pages/CodexPage";
import NotFound from "@/pages/not-found";

function Navigation() {
  const [location] = useLocation();
  
  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 bg-slate-800/80 backdrop-blur-lg rounded-full border border-purple-500/30 p-2">
      <div className="flex space-x-1">
        <Link href="/" className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
          location === '/' 
            ? 'bg-purple-500/30 text-purple-400' 
            : 'text-gray-400 hover:text-purple-300'
        }`}>
          🔮 Ritual
        </Link>
        <Link href="/codex" className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
          location === '/codex' 
            ? 'bg-amber-500/30 text-amber-400' 
            : 'text-gray-400 hover:text-amber-300'
        }`}>
          📚 Codex
        </Link>
      </div>
    </nav>
  );
}

function Router() {
  return (
    <>
      <Navigation />
      <Switch>
        <Route path="/" component={() => 
          <ShinVaelNoctis 
            bloomID="ΔV-777"
            chant={['voɲlae', 'tulqaar']}
            reflective={true}
          />
        } />
        <Route path="/codex" component={CodexPage} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
