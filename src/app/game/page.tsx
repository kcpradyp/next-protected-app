'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Game() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [targetPosition, setTargetPosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsPlaying(false);
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setGameOver(false);
    moveTarget();
  };

  const moveTarget = () => {
    const x = Math.random() * 80 + 10; // 10% to 90% of container width
    const y = Math.random() * 60 + 20; // 20% to 80% of container height
    setTargetPosition({ x, y });
  };

  const hitTarget = () => {
    if (isPlaying) {
      setScore((prev) => prev + 10);
      moveTarget();
    }
  };

  const resetGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(false);
    setGameOver(false);
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800'>
      <div className='container mx-auto px-4 py-16'>
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-8'>
            <h1 className='text-5xl font-bold text-gray-900 dark:text-white mb-6'>Protected Game Zone</h1>
            <p className='text-xl text-gray-600 dark:text-gray-300 mb-4'>Welcome to the exclusive game section</p>
            <div className='inline-flex items-center px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium'>
              ✓ Authenticated Access
            </div>
          </div>

          <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8'>
            <div className='text-center mb-6'>
              <h2 className='text-3xl font-semibold text-gray-900 dark:text-white mb-4'>Click the Target Game</h2>
              <p className='text-gray-600 dark:text-gray-300 mb-6'>
                Click on the moving target to score points! You have 30 seconds.
              </p>
            </div>

            <div className='flex justify-center items-center gap-8 mb-6'>
              <div className='text-center'>
                <div className='text-2xl font-bold text-blue-600 dark:text-blue-400'>Score</div>
                <div className='text-3xl font-bold text-gray-900 dark:text-white'>{score}</div>
              </div>
              <div className='text-center'>
                <div className='text-2xl font-bold text-red-600 dark:text-red-400'>Time</div>
                <div className='text-3xl font-bold text-gray-900 dark:text-white'>{timeLeft}s</div>
              </div>
            </div>

            <div className='flex justify-center gap-4 mb-8'>
              {!isPlaying && !gameOver && (
                <button
                  onClick={startGame}
                  className='px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors'
                >
                  Start Game
                </button>
              )}
              {gameOver && (
                <button
                  onClick={resetGame}
                  className='px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors'
                >
                  Play Again
                </button>
              )}
            </div>

            <div className='relative bg-gray-100 dark:bg-gray-700 rounded-lg h-96 overflow-hidden'>
              {isPlaying && (
                <button
                  onClick={hitTarget}
                  className='absolute w-16 h-16 bg-red-500 rounded-full hover:bg-red-600 transition-colors transform -translate-x-1/2 -translate-y-1/2'
                  style={{
                    left: `${targetPosition.x}%`,
                    top: `${targetPosition.y}%`,
                    animation: 'pulse 1s infinite',
                  }}
                >
                  <span className='sr-only'>Target</span>
                </button>
              )}

              {gameOver && (
                <div className='absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg'>
                  <div className='text-center text-white'>
                    <h3 className='text-3xl font-bold mb-4'>Game Over!</h3>
                    <p className='text-xl mb-4'>Final Score: {score}</p>
                    <p className='text-lg'>
                      {score >= 100 ? 'Excellent!' : score >= 50 ? 'Good job!' : 'Keep practicing!'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-8'>
            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6'>
              <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>Game Rules</h3>
              <ul className='space-y-2 text-gray-600 dark:text-gray-300'>
                <li>• Click on the red target to score 10 points</li>
                <li>• You have 30 seconds to play</li>
                <li>• The target moves to a new position after each hit</li>
                <li>• Try to get the highest score possible!</li>
              </ul>
            </div>

            <div className='bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6'>
              <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>High Scores</h3>
              <div className='space-y-2 text-gray-600 dark:text-gray-300'>
                <div className='flex justify-between'>
                  <span>🥇 Best Score:</span>
                  <span className='font-semibold'>150</span>
                </div>
                <div className='flex justify-between'>
                  <span>🥈 Second:</span>
                  <span className='font-semibold'>120</span>
                </div>
                <div className='flex justify-between'>
                  <span>🥉 Third:</span>
                  <span className='font-semibold'>100</span>
                </div>
              </div>
            </div>
          </div>

          <div className='text-center'>
            <Link
              href='/'
              className='inline-flex items-center px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors mr-4'
            >
              ← Back to Home
            </Link>
            <Link
              href='/admin'
              className='inline-flex items-center px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors'
            >
              Go to Admin →
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
          }
        }
      `}</style>
    </div>
  );
}
