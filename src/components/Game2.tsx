'use client';

import { useState, useEffect, useCallback } from 'react';

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type Position = { x: number; y: number };

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_FOOD = { x: 5, y: 5 };
const INITIAL_DIRECTION = 'RIGHT' as Direction;
const SPEED = 150;

export default function Game2() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>(INITIAL_FOOD);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [gameActive, setGameActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Load high score dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem('snake_highscore');
    if (saved) setHighScore(Number(saved));
  }, []);

  // Generate makanan di posisi acak
  const generateFood = useCallback((snakeBody: Position[]): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (snakeBody.some(s => s.x === newFood.x && s.y === newFood.y));
    return newFood;
  }, []);

  // Handle keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!gameActive) return;
      switch (e.key) {
        case 'ArrowUp':    if (direction !== 'DOWN')  setDirection('UP');    break;
        case 'ArrowDown':  if (direction !== 'UP')    setDirection('DOWN');  break;
        case 'ArrowLeft':  if (direction !== 'RIGHT') setDirection('LEFT');  break;
        case 'ArrowRight': if (direction !== 'LEFT')  setDirection('RIGHT'); break;
      }
      e.preventDefault();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gameActive, direction]);

  // Game loop
  useEffect(() => {
    if (!gameActive) return;

    const interval = setInterval(() => {
      setSnake(prev => {
        const head = prev[0];
        let newHead: Position;

        switch (direction) {
          case 'UP':    newHead = { x: head.x, y: head.y - 1 }; break;
          case 'DOWN':  newHead = { x: head.x, y: head.y + 1 }; break;
          case 'LEFT':  newHead = { x: head.x - 1, y: head.y }; break;
          case 'RIGHT': newHead = { x: head.x + 1, y: head.y }; break;
        }

        // Cek tabrakan dinding
        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE
        ) {
          setGameActive(false);
          setGameOver(true);
          return prev;
        }

        // Cek tabrakan badan sendiri
        if (prev.some(s => s.x === newHead.x && s.y === newHead.y)) {
          setGameActive(false);
          setGameOver(true);
          return prev;
        }

        // Cek makan food
        const ateFood = newHead.x === food.x && newHead.y === food.y;
        const newSnake = ateFood ? [newHead, ...prev] : [newHead, ...prev.slice(0, -1)];

        if (ateFood) {
          setScore(s => {
            const newScore = s + 10;
            setHighScore(h => {
              if (newScore > h) {
                localStorage.setItem('snake_highscore', newScore.toString());
                return newScore;
              }
              return h;
            });
            return newScore;
          });
          setFood(generateFood(newSnake));
        }

        return newSnake;
      });
    }, SPEED);

    return () => clearInterval(interval);
  }, [gameActive, direction, food, generateFood]);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(INITIAL_FOOD);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setGameActive(true);
  };

  // Kontrol mobile (tombol arah)
  const handleMobileControl = (dir: Direction) => {
    if (!gameActive) return;
    if (dir === 'UP' && direction !== 'DOWN') setDirection('UP');
    if (dir === 'DOWN' && direction !== 'UP') setDirection('DOWN');
    if (dir === 'LEFT' && direction !== 'RIGHT') setDirection('LEFT');
    if (dir === 'RIGHT' && direction !== 'LEFT') setDirection('RIGHT');
  };

  return (
    <div className="flex flex-col items-center mt-10">

      {/* Panel Info */}
      <div className="bg-white/85 backdrop-blur-md rounded-2xl shadow-2xl p-8 text-center mb-6 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-4">🐍 Snake Game</h1>
        <div className="flex justify-center gap-6 mb-3">
          <div className="bg-green-500 text-white px-5 py-2 rounded-xl font-semibold text-lg">
            Score: {score}
          </div>
          <div className="bg-yellow-500 text-white px-5 py-2 rounded-xl font-semibold text-lg">
            Best: {highScore}
          </div>
        </div>
        <p className="text-gray-500 text-sm">Gunakan tombol panah ⬆️⬇️⬅️➡️ untuk bergerak</p>
      </div>

      {/* Grid Game */}
      <div
        className="relative bg-gray-900 rounded-xl overflow-hidden shadow-2xl border-4 border-gray-700"
        style={{ width: GRID_SIZE * CELL_SIZE, height: GRID_SIZE * CELL_SIZE }}
      >
        {/* Grid lines */}
        {Array.from({ length: GRID_SIZE }).map((_, row) =>
          Array.from({ length: GRID_SIZE }).map((_, col) => (
            <div
              key={`${row}-${col}`}
              className="absolute border border-gray-800/30"
              style={{
                width: CELL_SIZE,
                height: CELL_SIZE,
                left: col * CELL_SIZE,
                top: row * CELL_SIZE,
              }}
            />
          ))
        )}

        {/* Snake */}
        {snake.map((seg, i) => (
          <div
            key={i}
            className="absolute rounded-sm transition-all"
            style={{
              width: CELL_SIZE - 1,
              height: CELL_SIZE - 1,
              left: seg.x * CELL_SIZE,
              top: seg.y * CELL_SIZE,
              backgroundColor: i === 0 ? '#22c55e' : '#4ade80', // kepala lebih gelap
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute flex items-center justify-center"
          style={{
            width: CELL_SIZE,
            height: CELL_SIZE,
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
            fontSize: CELL_SIZE - 4,
          }}
        >
          🍎
        </div>

        {/* Overlay Start / Game Over */}
        {!gameActive && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center">
            {gameOver ? (
              <>
                <p className="text-red-400 text-2xl font-bold mb-2">Game Over!</p>
                <p className="text-white text-lg mb-4">Score: {score}</p>
                {score >= highScore && score > 0 && (
                  <p className="text-yellow-400 font-bold mb-4">🏆 New High Score!</p>
                )}
              </>
            ) : (
              <p className="text-white text-xl font-bold mb-4">Siap main? 🐍</p>
            )}
            <button
              onClick={startGame}
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-xl text-lg transition-all hover:scale-105"
            >
              {gameOver ? '🔄 Main Lagi' : '▶ Start Game'}
            </button>
          </div>
        )}
      </div>

      {/* Kontrol Mobile */}
      <div className="mt-6 flex flex-col items-center gap-2">
        <button onClick={() => handleMobileControl('UP')}
          className="bg-white/80 hover:bg-white w-12 h-12 rounded-xl text-xl shadow font-bold">⬆️</button>
        <div className="flex gap-2">
          <button onClick={() => handleMobileControl('LEFT')}
            className="bg-white/80 hover:bg-white w-12 h-12 rounded-xl text-xl shadow font-bold">⬅️</button>
          <button onClick={() => handleMobileControl('DOWN')}
            className="bg-white/80 hover:bg-white w-12 h-12 rounded-xl text-xl shadow font-bold">⬇️</button>
          <button onClick={() => handleMobileControl('RIGHT')}
            className="bg-white/80 hover:bg-white w-12 h-12 rounded-xl text-xl shadow font-bold">➡️</button>
        </div>
      </div>

    </div>
  );
}