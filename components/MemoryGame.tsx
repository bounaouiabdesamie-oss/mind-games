
import React, { useState, useEffect } from 'react';

const EMOJIS = ['🧠', '⚡', '💡', '🔥', '🔋', '🚀', '💎', '🌈', '🧩', '🎨', '🎯', '🎰'];

interface MemoryGameProps {
  onGameOver: (score: number) => void;
}

const MemoryGame: React.FC<MemoryGameProps> = ({ onGameOver }) => {
  const [cards, setCards] = useState<{ id: number; emoji: string; flipped: boolean; matched: boolean }[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const initGame = () => {
    const deck = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, flipped: false, matched: false }));
    setCards(deck);
    setSelected([]);
    setMoves(0);
    setMatches(0);
    setIsActive(true);
  };

  useEffect(() => {
    if (isActive && matches === EMOJIS.length) {
      const finalScore = Math.max(10, 1000 - (moves * 15));
      setIsActive(false);
      onGameOver(finalScore);
    }
  }, [matches, moves, isActive, onGameOver]);

  const handleCardClick = (id: number) => {
    if (!isActive || selected.length === 2 || cards[id].flipped || cards[id].matched) return;

    const newCards = [...cards];
    newCards[id].flipped = true;
    setCards(newCards);

    const newSelected = [...selected, id];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = newSelected;
      
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === first || c.id === second) ? { ...c, matched: true } : c
          ));
          setMatches(prev => prev + 1);
          setSelected([]);
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === first || c.id === second) ? { ...c, flipped: false } : c
          ));
          setSelected([]);
        }, 800);
      }
    }
  };

  if (!isActive && cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-slate-900 rounded-3xl border border-slate-800">
        <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-pink-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="9" x2="9" y1="3" y2="21"/><line x1="15" x2="15" y1="3" y2="21"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/></svg>
        </div>
        <h2 className="text-3xl font-bold mb-2">Memory Match</h2>
        <p className="text-slate-400 mb-8 max-w-md">Train your visual memory by finding pairs in as few moves as possible.</p>
        <button 
          onClick={initGame}
          className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20"
        >
          Start Training
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8 bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
        <div className="flex gap-8">
          <div>
            <span className="text-slate-500 text-xs uppercase font-bold tracking-wider block">Moves</span>
            <span className="text-xl font-bold text-white">{moves}</span>
          </div>
          <div>
            <span className="text-slate-500 text-xs uppercase font-bold tracking-wider block">Matches</span>
            <span className="text-xl font-bold text-indigo-400">{matches} / {EMOJIS.length}</span>
          </div>
        </div>
        <button onClick={initGame} className="text-slate-400 hover:text-white transition-colors">Restart</button>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 sm:gap-4">
        {cards.map((card) => (
          <div 
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={`aspect-square cursor-pointer transition-all duration-300 transform rounded-xl sm:rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shadow-xl
              ${card.flipped || card.matched 
                ? 'bg-slate-800 rotate-0 border-2 border-indigo-500/30' 
                : 'bg-slate-700 hover:bg-slate-600 rotate-y-180 border-2 border-slate-600'}`}
          >
            {(card.flipped || card.matched) ? card.emoji : ''}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemoryGame;
