"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useKonamiCode } from "@/src/lib/useKonamiCode";

// Konami Code Easter Egg
export function KonamiEasterEgg() {
  const konamiActivated = useKonamiCode();
  const [visible, setVisible] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [targetSize, setTargetSize] = useState(16);
  const [targetSpeed, setTargetSpeed] = useState(3);
  const [highScore, setHighScore] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load high score from localStorage if available
    const savedHighScore = localStorage.getItem('konamiHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
  }, []);

  useEffect(() => {
    if (konamiActivated) {
      setVisible(true);
      setGameStarted(false);
      setGameOver(false);
      setScore(0);
      setTimeLeft(15);
      setTargetSize(16);
      setTargetSpeed(3);
    }
  }, [konamiActivated]);

  // Timer for the game
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (gameStarted && !gameOver) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [gameStarted, gameOver]);

  // Update high score when game ends
  useEffect(() => {
    if (gameOver && score > highScore) {
      setHighScore(score);
      localStorage.setItem('konamiHighScore', score.toString());
    }
  }, [gameOver, score, highScore]);

  const startGame = () => {
    setGameStarted(true);
    setGameOver(false);
    setScore(0);
    setTimeLeft(15);
    setTargetSize(16);
    setTargetSpeed(3);
  };

  const handleClick = () => {
    if (gameStarted && !gameOver) {
      // Increase score
      setScore(prev => prev + 1);
      
      // Make game progressively harder
      if (score > 0 && score % 5 === 0) {
        // Decrease target size (min 8)
        setTargetSize(prev => Math.max(prev - 1, 8));
        
        // Increase target speed (max 6)
        setTargetSpeed(prev => Math.min(prev + 0.3, 6));
      }
    }
  };

  const closeEasterEgg = () => {
    setVisible(false);
    setGameStarted(false);
    setGameOver(false);
  };

  // Escape key handler and focus trap
  useEffect(() => {
    if (!visible) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeEasterEgg();
      }
    };

    // Focus first interactive element
    const focusableElements = modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements?.[0] as HTMLElement;
    firstElement?.focus();

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          role="dialog"
          aria-modal="true"
          aria-labelledby="konami-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEasterEgg();
          }}
        >
          <motion.div
            ref={modalRef}
            initial={{ scale: 0.8, rotate: 0 }}
            animate={{ 
              scale: 1,
              rotate: [0, 10, -10, 10, -5, 5, 0],
              transition: { duration: 0.5 }
            }}
            className="p-8 text-center bg-linear-to-r from-teal-500 to-blue-500 rounded-lg shadow-xl max-w-md w-full"
          >
            <h2 id="konami-title" className="mb-4 text-3xl font-bold text-white">🎮 Konami Code Activated!</h2>
            
            {!gameStarted && !gameOver ? (
              <>
                <p className="mb-6 text-white">You found a secret mini-game! Click the button below to start.</p>
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">↑</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">↑</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">↓</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">↓</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">←</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">→</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">←</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">→</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">B</span>
                  <span className="inline-block p-2 font-mono text-xs font-bold text-white bg-black/30 rounded">A</span>
                </div>
                
                {highScore > 0 && (
                  <div className="mb-6 p-3 bg-black/20 rounded-lg">
                    <p className="text-white text-sm">Your High Score: <span className="font-bold text-yellow-300">{highScore}</span></p>
                  </div>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="px-6 py-2 font-bold text-teal-600 bg-white rounded-full shadow-lg"
                >
                  Start Mini-Game
                </motion.button>
              </>
            ) : gameOver ? (
              <>
                <p className="mb-2 text-white">Game Over!</p>
                <div className="mb-4">
                  <div className="text-5xl font-bold text-white">{score}</div>
                  <p className="text-white text-sm mt-1">Your Score</p>
                </div>
                
                {score >= highScore && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mb-6 p-3 bg-yellow-500/30 rounded-lg border border-yellow-400"
                  >
                    <p className="text-white font-bold">🏆 New High Score! 🏆</p>
                  </motion.div>
                )}
                
                <div className="flex gap-3 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startGame}
                    className="px-6 py-2 font-bold text-teal-600 bg-white rounded-full shadow-lg"
                  >
                    Play Again
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={closeEasterEgg}
                    className="px-6 py-2 font-bold text-white bg-black/30 rounded-full shadow-lg"
                  >
                    Close
                  </motion.button>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-white">
                    <span className="text-sm">Score</span>
                    <div className="text-3xl font-bold">{score}</div>
                  </div>
                  
                  <div className="text-white">
                    <span className="text-sm">Time</span>
                    <div className={`text-3xl font-bold ${timeLeft <= 5 ? 'text-red-300 animate-pulse' : ''}`}>
                      {timeLeft}s
                    </div>
                  </div>
                </div>
                
                <div className="relative w-full h-48 bg-black/20 rounded-lg mb-6 overflow-hidden border-2 border-white/20">
                  <motion.div
                    initial={{ x: 0, y: 0 }}
                    animate={{ 
                      x: [0, 100, -100, 50, -50, 150, -150, 0],
                      y: [0, -50, 50, -20, 20, -70, 70, 0],
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 7 / targetSpeed,
                      ease: "easeInOut"
                    }}
                    className="absolute"
                    style={{ left: "40%", top: "40%" }}
                  >
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={handleClick}
                      className={`w-${targetSize} h-${targetSize} bg-linear-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg hover:from-yellow-300 hover:to-orange-400 transition-colors`}
                      style={{ width: `${targetSize * 4}px`, height: `${targetSize * 4}px` }}
                    >
                      <span className="text-2xl">🎯</span>
                    </motion.button>
                  </motion.div>
                </div>
                
                <p className="text-white text-sm mb-4">Click the target as many times as you can!</p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={closeEasterEgg}
                  className="px-6 py-2 font-bold text-teal-600 bg-white rounded-full shadow-lg"
                >
                  Quit Game
                </motion.button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Click Pattern Easter Egg
export function ClickPatternEasterEgg() {
  const [clicks, setClicks] = useState<number[]>([]);
  const [activated, setActivated] = useState(false);
  const pattern = [1, 1, 2, 3, 5, 8]; // Fibonacci sequence
  
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Only track clicks on specific elements with data-egg="fibonacci"
      const target = e.target as HTMLElement;
      const eggValue = target.getAttribute("data-egg");
      
      if (eggValue === "fibonacci") {
        const value = parseInt(target.getAttribute("data-value") || "0");
        setClicks((prev) => {
          const newClicks = [...prev, value];
          // Only keep the last 6 clicks
          if (newClicks.length > 6) {
            return newClicks.slice(newClicks.length - 6);
          }
          return newClicks;
        });
      }
    };
    
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);
  
  useEffect(() => {
    // Check if the last 6 clicks match the pattern
    if (clicks.length === 6) {
      const match = clicks.every((click, index) => click === pattern[index]);
      if (match) {
        setActivated(true);
        const timer = setTimeout(() => setActivated(false), 5000);
        return () => clearTimeout(timer);
      }
    }
  }, [clicks]);
  
  return (
    <AnimatePresence>
      {activated && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
        >
          <motion.div
            className="p-8 text-center bg-linear-to-r from-amber-500 to-pink-500 rounded-lg shadow-xl"
            animate={{ 
              y: [0, -10, 0],
              transition: { repeat: Infinity, duration: 2 }
            }}
          >
            <h2 className="mb-4 text-3xl font-bold text-white">🧮 Fibonacci Sequence Found!</h2>
            <p className="mb-6 text-white">You discovered the mathematical pattern! Impressive!</p>
            <div className="flex justify-center space-x-2">
              {pattern.map((num, index) => (
                <span key={index} className="inline-block p-2 font-mono text-lg font-bold text-white bg-black/30 rounded">
                  {num}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Hidden Message Easter Egg (triggered by typing a specific word)
export function TypedMessageEasterEgg() {
  const [typedKeys, setTypedKeys] = useState<string>("");
  const [activated, setActivated] = useState(false);
  const secretWord = "portfolio";
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only track alphabetical keys
      if (/^[a-zA-Z]$/.test(e.key)) {
        setTypedKeys((prev) => {
          const newTyped = prev + e.key.toLowerCase();
          // Only keep the last 10 characters
          if (newTyped.length > 10) {
            return newTyped.slice(newTyped.length - 10);
          }
          return newTyped;
        });
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  
  useEffect(() => {
    // Check if the typed keys include the secret word
    if (typedKeys.includes(secretWord)) {
      setActivated(true);
      setTypedKeys(""); // Reset typed keys
      const timer = setTimeout(() => setActivated(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [typedKeys]);
  
  return (
    <AnimatePresence>
      {activated && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
        >
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="p-8 text-center bg-linear-to-r from-purple-500 to-indigo-500 rounded-lg shadow-xl"
          >
            <h2 className="mb-4 text-3xl font-bold text-white">⌨️ Secret Word Discovered!</h2>
            <p className="mb-6 text-white">You typed the magic word: &quot;{secretWord}&quot;!</p>
            <div className="p-4 font-mono text-sm text-white bg-black/30 rounded">
              <p>Thank you for exploring my portfolio in detail!</p>
              <p className="mt-2">Feel free to reach out for collaboration opportunities.</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Combined Easter Eggs Component
export function EasterEggs() {
  return (
    <>
      <KonamiEasterEgg />
      <ClickPatternEasterEgg />
      <TypedMessageEasterEgg />
    </>
  );
}