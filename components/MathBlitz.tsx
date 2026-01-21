
import React, { useState, useEffect, useCallback } from 'react';
import { GameType } from '../types';

interface MathBlitzProps {
  onGameOver: (score: number) => void;
}

const MathBlitz: React.FC<MathBlitzProps> = ({ onGameOver }) => {
  const [problem, setProblem] = useState({ q: '', a: 0 });
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);
  const [message, setMessage] = useState('');

  const generateProblem = useCallback(() => {
    const operators = ['+', '-', '*'];
    const op = operators[Math.floor(Math.random() * operators.length)];
    let n1, n2;
    
    if (op === '*') {
      n1 = Math.floor(Math.random() * 12) + 1;
      n2 = Math.floor(Math.random() * 12) + 1;
    } else {
      n1 = Math.floor(Math.random() * 50) + 1;
      n2 = Math.floor(Math.random() * 50) + 1;
    }

    let ans;
    switch(op) {
      case '+': ans = n1 + n2; break;
      case '-': ans = n1 - n2; break;
      case '*': ans = n1 * n2; break;
      default: ans = 0;
    }

    setProblem({ q: `${n1} ${op} ${n2}`, a: ans });
  }, []);

  const startGame = () => {
    setIsActive(true);
    setScore(0);
    setTimeLeft(30);
    generateProblem();
  };

  useEffect(() => {
    let timer: any;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      onGameOver(score);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft, score, onGameOver]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isActive) return;

    if (parseInt(userInput) === problem.a) {
      setScore(prev => prev + 10);
      setMessage('Correct! +10');
      setTimeout(() => setMessage(''), 500);
      setUserInput('');
      generateProblem();
    } else {
      setMessage('Oops!');
      setTimeout(() => setMessage(''), 500);
      setUserInput('');
    }
  };

  if (!isActive && timeLeft === 30) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-slate-900 rounded-3xl border border-slate-800">
        <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-amber-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>
        </div>
        <h2 className="text-3xl font-bold mb-2">Math Blitz</h2>
        <p className="text-slate-400 mb-8 max-w-md">Solve as many arithmetic problems as you can in 30 seconds. Accuracy and speed are key!</p>
        <button 
          onClick={startGame}
          className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20"
        >
          Start Training
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center max-w-md mx-auto p-8 bg-slate-900 rounded-3xl border border-slate-800">
      <div className="w-full flex justify-between items-center mb-12">
        <div className="flex flex-col">
          <span className="text-slate-500 text-xs uppercase font-bold tracking-wider">Score</span>
          <span className="text-2xl font-bold text-indigo-400">{score}</span>
        </div>
        <div className={`flex flex-col items-end ${timeLeft < 5 ? 'animate-pulse text-red-500' : ''}`}>
          <span className="text-slate-500 text-xs uppercase font-bold tracking-wider">Time</span>
          <span className="text-2xl font-bold">{timeLeft}s</span>
        </div>
      </div>

      <div className="relative mb-8 text-center">
        <h3 className="text-5xl font-black text-white">{problem.q}</h3>
        {message && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-lg font-bold text-green-400">
            {message}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="w-full">
        <input 
          autoFocus
          type="number" 
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl px-6 py-4 text-2xl text-center font-bold focus:outline-none focus:border-indigo-500 transition-colors"
          placeholder="Answer"
        />
        <button 
          type="submit"
          className="w-full mt-4 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold transition-all"
        >
          Check
        </button>
      </form>
    </div>
  );
};

export default MathBlitz;
