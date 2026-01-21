
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import MathBlitz from './components/MathBlitz';
import MemoryGame from './components/MemoryGame';
import LogicPuzzles from './components/LogicPuzzles';
import StatsDashboard from './components/StatsDashboard';
import { GameType, UserStats, GameSession } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [currentGame, setCurrentGame] = useState<GameType | null>(null);
  const [showResult, setShowResult] = useState<number | null>(null);
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('neural_stats');
    if (saved) return JSON.parse(saved);
    return {
      sessions: [],
      totalScore: 0,
      bestScores: {
        [GameType.LOGIC]: 0,
        [GameType.MEMORY]: 0,
        [GameType.MATH]: 0,
        [GameType.SPEED]: 0,
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('neural_stats', JSON.stringify(stats));
  }, [stats]);

  const handleGameOver = (score: number) => {
    if (!currentGame) return;

    const newSession: GameSession = {
      id: Date.now().toString(),
      type: currentGame,
      score,
      timestamp: Date.now(),
      duration: 30, // Rough estimate
    };

    setStats(prev => {
      const newBest = { ...prev.bestScores };
      if (score > newBest[currentGame]) {
        newBest[currentGame] = score;
      }
      return {
        sessions: [...prev.sessions, newSession],
        totalScore: prev.totalScore + score,
        bestScores: newBest
      };
    });

    setShowResult(score);
    setCurrentGame(null);
  };

  const resetToHome = () => {
    setCurrentGame(null);
    setShowResult(null);
    setActiveTab('home');
  };

  const renderHome = () => (
    <div className="space-y-12">
      <div className="text-center py-12">
        <h2 className="text-4xl sm:text-6xl font-black mb-6 bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
          Peak Cognitive Performance
        </h2>
        <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto">
          Elevate your intelligence with daily micro-training sessions powered by AI and neuroscientific patterns.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logic Card */}
        <div 
          onClick={() => setCurrentGame(GameType.LOGIC)}
          className="group cursor-pointer bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] hover:border-indigo-500/50 hover:bg-slate-800/50 transition-all duration-300"
        >
          <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
          </div>
          <h3 className="text-2xl font-bold mb-2">Logic Lab</h3>
          <p className="text-slate-500 mb-6">Lateral thinking and deductive reasoning using AI-generated scenarios.</p>
          <div className="flex justify-between items-center mt-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-600">Best: {stats.bestScores[GameType.LOGIC]}</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">Start <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
          </div>
        </div>

        {/* Memory Card */}
        <div 
          onClick={() => setCurrentGame(GameType.MEMORY)}
          className="group cursor-pointer bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] hover:border-pink-500/50 hover:bg-slate-800/50 transition-all duration-300"
        >
          <div className="w-14 h-14 bg-pink-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
          </div>
          <h3 className="text-2xl font-bold mb-2">Recall Matrix</h3>
          <p className="text-slate-500 mb-6">Strengthen your visual working memory through high-speed pattern recognition.</p>
          <div className="flex justify-between items-center mt-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-600">Best: {stats.bestScores[GameType.MEMORY]}</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">Start <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
          </div>
        </div>

        {/* Math Card */}
        <div 
          onClick={() => setCurrentGame(GameType.MATH)}
          className="group cursor-pointer bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] hover:border-amber-500/50 hover:bg-slate-800/50 transition-all duration-300"
        >
          <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
          </div>
          <h3 className="text-2xl font-bold mb-2">Math Blitz</h3>
          <p className="text-slate-500 mb-6">Sharpen numerical processing speed with rapid-fire arithmetic challenges.</p>
          <div className="flex justify-between items-center mt-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-600">Best: {stats.bestScores[GameType.MATH]}</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">Start <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResult = () => (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center animate-in zoom-in-95 duration-300">
      <div className="w-2