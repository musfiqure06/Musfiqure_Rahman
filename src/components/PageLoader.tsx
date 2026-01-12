import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/siteConfig';

const PageLoader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [typedText, setTypedText] = useState('');

  const bootSequence = [
    ">>> SYSTEM BOOT INITIATED...",
    ">>> BIOS v2.4.1 - DIGITAL PERSONA OS",
    ">>> MEMORY: 64GB DDR5 @ 6400MHz ✓",
    ">>> STORAGE: 2TB NVMe PCIe 4.0 ✓",
    ">>> CPU: 16-Core Quantum Processor ✓",
    ">>> GPU: RTX 5090 Ti 24GB ✓",
    ">>> NETWORK: 10GbE Quantum Link ✓",
    ">>> LOADING CYBERNEURAL INTERFACE...",
    ">>> DECRYPTING PERSONALITY MATRIX...",
    ">>> ACTIVATING DIGITAL PERSONA...",
    ">>> ESTABLISHING CONNECTION TO MAINFRAME...",
    ">>> INITIALIZING MUSFIQURE RAHMAN PROTOCOL...",
    ">>> SYSTEM READY. WELCOME BACK, ADMIN."
  ];

  useEffect(() => {
    // Typewriter effect for boot sequence - 2x FASTER
    if (currentLine < bootSequence.length) {
      const currentCommand = bootSequence[currentLine];
      let charIndex = 0;
      
      // Fast typing - reduced from 30-70ms to 15-35ms
      const typeInterval = setInterval(() => {
        if (charIndex <= currentCommand.length) {
          setTypedText(currentCommand.substring(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typeInterval);
          // Reduced delay from 200ms to 100ms
          setTimeout(() => {
            setTerminalLines(prev => [...prev, currentCommand]);
            setCurrentLine(prev => prev + 1);
            setTypedText('');
            
            // Update progress faster
            const newProgress = Math.min(100, ((currentLine + 1) / bootSequence.length) * 100);
            setProgress(newProgress);
          }, 100); // 2x faster
        }
      }, 15 + Math.random() * 20); // 2x faster typing

      return () => clearInterval(typeInterval);
    }
  }, [currentLine]);

  useEffect(() => {
    // Fast progress animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 4; // Increased from 2 to 4 (2x faster)
      });
    }, 50); // Reduced interval for faster updates

    // Complete loading when all lines are shown OR progress reaches 100
    if ((currentLine >= bootSequence.length && progress >= 100) || progress >= 100) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500); // Reduced from 1000ms to 500ms
      
      return () => {
        clearTimeout(timer);
        clearInterval(progressInterval);
      };
    }

    return () => clearInterval(progressInterval);
  }, [currentLine, progress]);

  // Matrix rain effect dots - FASTER
  const matrixDots = Array.from({ length: 80 }).map((_, i) => ({ // Increased dots for more density
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    speed: 0.3 + Math.random() * 1.2, // Faster falling
    size: 1 + Math.random() * 3, // Smaller dots
    opacity: 0.4 + Math.random() * 0.6
  }));

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">
      {/* Matrix Rain Background - FASTER */}
      <div className="absolute inset-0">
        {matrixDots.map(dot => (
          <div
            key={dot.id}
            className="absolute rounded-full bg-green-400"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              opacity: dot.opacity,
              filter: 'blur(0.5px)',
              animation: `matrixFall ${dot.speed}s linear infinite`,
              animationDelay: `${Math.random() * 1}s` // Reduced delay
            }}
          />
        ))}
      </div>

      {/* Scan Lines Overlay - FASTER */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-900/5 to-transparent opacity-40">
        <div className="h-0.5 bg-green-400/30 animate-scan" 
             style={{ animationDuration: '1.5s' }} /> {/* 2x faster */}
      </div>

      {/* CRT Screen Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20256%20144%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cdefs%3E%3Cpattern%20id%3D%22grid%22%20width%3D%224%22%20height%3D%224%22%20patternUnits%3D%22userSpaceOnUse%22%3E%3Cpath%20d%3D%22M%204%200%20L%200%200%200%204%22%20fill%3D%22none%22%20stroke%3D%22rgba(0%2C255%2C0%2C0.1)%22%20stroke-width%3D%220.5%22%2F%3E%3C%2Fpattern%3E%3C%2Fdefs%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url(%23grid)%22%2F%3E%3C%2Fsvg%3E')]" 
           style={{ mixBlendMode: 'overlay' }} />

      <div className="relative h-full flex flex-col items-center justify-center p-4 font-mono">
        {/* Terminal Header */}
        <div className="w-full max-w-3xl mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" style={{animationDuration: '0.5s'}} />
              <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" style={{animationDuration: '0.5s'}} />
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" style={{animationDuration: '0.5s'}} />
            </div>
            <div className="text-green-400 text-sm tracking-widest">
              TERMINAL://boot_sequence/exec
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span className="text-green-400 text-xs">[CONNECTED]</span>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" style={{animationDuration: '0.7s'}} />
            </div>
          </div>

          {/* Terminal Output */}
          <div className="bg-black/80 backdrop-blur-sm border border-green-500/30 rounded-lg p-6 shadow-2xl shadow-green-500/10">
            <div className="mb-4">
              <div className="text-green-400 text-sm mb-2 flex items-center gap-2">
                <span className="font-bold">root@digital-persona:~</span>
                <span className="animate-pulse" style={{animationDuration: '0.5s'}}>#</span>
              </div>
              
              {/* Boot Sequence Output */}
              <div className="space-y-1 mb-4 max-h-40 overflow-y-auto">
                {terminalLines.slice(-8).map((line, index) => ( // Show only last 8 lines
                  <div key={index} className="text-green-300 text-sm font-mono">
                    <span className="text-green-500 mr-2">$</span>
                    {line}
                  </div>
                ))}
              </div>

              {/* Currently Typing Line */}
              <div className="text-green-400 text-sm font-mono">
                <span className="text-green-500 mr-2">$</span>
                {typedText}
                <span className="ml-1 w-2 h-4 bg-green-500 animate-blink" style={{animationDuration: '0.3s'}} />
              </div>
            </div>

            {/* Progress Bar - Hacker Style - FASTER */}
            <div className="mt-6">
              <div className="flex justify-between text-xs text-green-400 mb-2">
                <span>SYSTEM INITIALIZATION</span>
                <span>{progress.toFixed(0)}%</span>
              </div>
              <div className="h-2 bg-green-900/30 rounded-full overflow-hidden border border-green-500/20">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-100" // Faster transition
                  style={{ width: `${progress}%` }}
                >
                  <div className="h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" 
                       style={{animationDuration: '1s'}} /> {/* 2x faster shimmer */}
                </div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-green-500 text-xs">[{
                  progress < 30 ? "DECRYPTING..." : 
                  progress < 60 ? "LOADING MODULES..." : 
                  progress < 90 ? "ESTABLISHING CONNECTION..." : 
                  "FINALIZING..."
                }]</span>
                <span className="text-green-400 text-xs">
                  {Math.floor(progress * 2.56)}/{Math.floor(256)} MB
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl w-full mt-6">
          {[
            { label: "CPU", value: `${Math.min(100, progress + 20)}%`, color: "bg-blue-500" },
            { label: "MEM", value: `${Math.min(100, progress + 15)}%`, color: "bg-purple-500" },
            { label: "NET", value: `${Math.min(100, progress + 25)}%`, color: "bg-cyan-500" },
            { label: "GPU", value: `${Math.min(100, progress + 10)}%`, color: "bg-rose-500" }
          ].map((stat, index) => (
            <div key={index} className="bg-black/50 border border-green-500/20 rounded p-2">
              <div className="flex justify-between items-center mb-1">
                <span className="text-green-400 text-xs">{stat.label}</span>
                <span className="text-white text-xs font-bold">{stat.value}</span>
              </div>
              <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${stat.color} rounded-full transition-all duration-300`} // Faster transition
                  style={{ width: stat.value }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Hacker Quote */}
        <div className="mt-6 text-center">
          <div className="text-green-400/70 text-xs tracking-widest border-t border-green-500/20 pt-3">
            <div className="animate-pulse" style={{animationDuration: '0.8s'}}>
              ACCESS GRANTED • SYSTEM INTEGRITY 100% • READY FOR INITIATION
            </div>
            <div className="mt-1 text-green-500/50 text-[10px]">
              {currentLine >= bootSequence.length - 2 ? "PRESS ANY KEY TO CONTINUE..." : "INITIALIZING SECURE CONNECTION..."}
            </div>
          </div>
        </div>
      </div>

      {/* Add CSS animations to index.css - 2x FASTER */}
      <style jsx>{`
        @keyframes matrixFall {
          0% { transform: translateY(-100px); opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-blink {
          animation: blink 0.5s infinite; /* 2x faster blink */
        }
        
        .animate-scan {
          animation: scan 1.5s linear infinite; /* 2x faster scan */
        }
        
        .animate-shimmer {
          animation: shimmer 1s infinite; /* 2x faster shimmer */
        }
        
        .animate-pulse {
          animation: pulse 0.8s infinite; /* Faster pulse */
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default PageLoader;