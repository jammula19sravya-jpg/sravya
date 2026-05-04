import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food on snake
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setFood(generateFood());
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prev => {
      const head = prev[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Self collision
      if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setIsPaused(true);
        return prev;
      }

      const newSnake = [newHead, ...prev];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !gameOver) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, gameOver]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] font-mono">
        <div className="flex flex-col items-start gap-1">
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Score</span>
          <div className="flex items-center gap-2 text-green-500 drop-shadow-[0_0_8px_#22c55e]">
            <Trophy className="w-4 h-4" />
            <span className="text-xl font-bold tracking-tighter">{score.toString().padStart(6, '0')}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 opacity-60">
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest">High</span>
          <span className="text-xl font-bold font-mono text-pink-500 drop-shadow-[0_0_8px_#ec4899]">{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      <div className="relative p-1 bg-zinc-800 rounded-sm border-2 border-zinc-700/50 overflow-hidden shadow-2xl">
        {/* The Grid Canvas */}
        <div 
          className="relative grid bg-black overflow-hidden"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(70vw, 360px)',
            aspectRatio: '1/1'
          }}
        >
          {/* Grid lines overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundSize: '18px 18px', backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)' }} />

          {/* Render Food */}
          <motion.div
            layoutId="food"
            className="absolute rounded-full bg-pink-500 shadow-[0_0_15px_#ec4899]"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${food.x * (100 / GRID_SIZE)}%`,
              top: `${food.y * (100 / GRID_SIZE)}%`,
            }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          />

          {/* Render Snake */}
          {snake.map((segment, i) => (
            <div
              key={`${i}-${segment.x}-${segment.y}`}
              className="absolute rounded-sm border-[1px] border-black/50"
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${segment.x * (100 / GRID_SIZE)}%`,
                top: `${segment.y * (100 / GRID_SIZE)}%`,
                backgroundColor: i === 0 ? '#22c55e' : `rgba(34, 197, 94, ${Math.max(0.2, 0.8 - i * 0.05)})`,
                boxShadow: i === 0 ? '0 0 15px #22c55e' : 'none',
                zIndex: i === 0 ? 10 : 1
              }}
            />
          ))}

          {/* Overlay States */}
          <AnimatePresence>
            {(gameOver || isPaused) && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-50 p-6 text-center"
              >
                {gameOver ? (
                  <>
                    <h2 className="text-3xl font-display font-black text-pink-500 tracking-tighter uppercase italic">DEFEAT_RECORDED</h2>
                    <p className="text-zinc-400 font-mono text-[10px] uppercase tracking-widest mb-4">Integrity status: Compromised</p>
                    <button 
                      onClick={resetGame}
                      className="flex items-center gap-2 px-8 py-2 bg-pink-500 text-black font-bold rounded-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                    >
                      <RotateCcw className="w-4 h-4" />
                      REBOOT ENGINE
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-3xl font-display font-black text-green-500 tracking-tighter uppercase italic">SYSTEM_HALTED</h2>
                    <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mb-4">Press SPACE or Resume to sync</p>
                    <button 
                      onClick={() => setIsPaused(false)}
                      className="flex items-center gap-2 px-8 py-2 bg-green-500 text-black font-bold rounded-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      RESUME_SYNC
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 text-center text-zinc-600 font-mono text-[9px] tracking-[0.3em] uppercase">
        <p>AWSD / ARROWS TO DRIFT</p>
        <p className="opacity-40 select-none">// SPACE TO HALT //</p>
      </div>
    </div>
  );
}
