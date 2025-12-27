
import React from 'react';
import { Player, Token, PlayerColor } from '../types';

interface BoardProps {
  players: Player[];
  onTokenClick: (token: Token) => void;
  currentTurn: PlayerColor;
}

const Board: React.FC<BoardProps> = ({ players, onTokenClick, currentTurn }) => {
  // Render the 15x15 grid
  const renderGrid = () => {
    const cells = [];
    for (let row = 0; row < 15; row++) {
      for (let col = 0; col < 15; col++) {
        let bgColor = 'bg-white';
        let isHome = false;

        // Base Areas
        if (row < 6 && col < 6) bgColor = 'bg-red-500';
        if (row < 6 && col > 8) bgColor = 'bg-blue-500';
        if (row > 8 && col > 8) bgColor = 'bg-yellow-400';
        if (row > 8 && col < 6) bgColor = 'bg-green-500';

        // Paths & Safe Zones
        if ((row === 7 && col > 0 && col < 6)) bgColor = 'bg-red-200';
        if ((col === 7 && row > 0 && row < 6)) bgColor = 'bg-blue-200';
        if ((row === 7 && col > 8 && col < 14)) bgColor = 'bg-yellow-200';
        if ((col === 7 && row > 8 && row < 14)) bgColor = 'bg-green-200';

        // Home Center
        if (row >= 6 && row <= 8 && col >= 6 && col <= 8) {
          bgColor = 'bg-slate-200';
          isHome = true;
          if (row === 6 && col === 7) bgColor = 'bg-blue-500';
          if (row === 8 && col === 7) bgColor = 'bg-green-500';
          if (row === 7 && col === 6) bgColor = 'bg-red-500';
          if (row === 7 && col === 8) bgColor = 'bg-yellow-400';
          if (row === 7 && col === 7) bgColor = 'bg-slate-800';
        }

        cells.push(
          <div 
            key={`${row}-${col}`} 
            className={`${bgColor} border-[0.5px] border-black/10 flex items-center justify-center relative`}
          >
            {/* Base Inner Whitespace */}
            {((row === 1 || row === 4) && (col === 1 || col === 4) && row < 6 && col < 6) && <div className="w-4 h-4 bg-white rounded-full opacity-50" />}
            {((row === 1 || row === 4) && (col === 10 || col === 13) && row < 6 && col > 8) && <div className="w-4 h-4 bg-white rounded-full opacity-50" />}
            {((row === 10 || row === 13) && (col === 10 || col === 13) && row > 8 && col > 8) && <div className="w-4 h-4 bg-white rounded-full opacity-50" />}
            {((row === 10 || row === 13) && (col === 1 || col === 4) && row > 8 && col < 6) && <div className="w-4 h-4 bg-white rounded-full opacity-50" />}
          </div>
        );
      }
    }
    return cells;
  };

  // This is a mapping helper for token positions
  // In a real Ludo, this would be a complete list of 15x15 coordinates
  const getTokenCoords = (token: Token): { row: number, col: number } => {
    if (token.status === 'BASE') {
        const bases: Record<PlayerColor, [number, number][]> = {
            RED: [[1, 1], [1, 4], [4, 1], [4, 4]],
            BLUE: [[1, 10], [1, 13], [4, 10], [4, 13]],
            YELLOW: [[10, 10], [10, 13], [13, 10], [13, 13]],
            GREEN: [[10, 1], [10, 4], [13, 1], [13, 4]]
        };
        const [r, c] = bases[token.color][token.id];
        return { row: r, col: c };
    }
    
    // Simplistic logical mapping for Demo
    // Normally we'd have a 52-step path array of [r, c]
    if (token.status === 'TRACK') {
        // Red's start is [6, 1]. This is just for visualization
        if (token.color === 'RED') return { row: 6, col: Math.min(6, 1 + token.position) };
        if (token.color === 'BLUE') return { row: Math.min(6, 1 + token.position), col: 8 };
        if (token.color === 'YELLOW') return { row: 8, col: Math.max(8, 13 - token.position) };
        if (token.color === 'GREEN') return { row: Math.max(8, 13 - token.position), col: 6 };
    }

    if (token.status === 'HOME_STRETCH') {
        if (token.color === 'RED') return { row: 7, col: 1 + token.position };
        if (token.color === 'BLUE') return { row: 1 + token.position, col: 7 };
        if (token.color === 'YELLOW') return { row: 7, col: 13 - token.position };
        if (token.color === 'GREEN') return { row: 13 - token.position, col: 7 };
    }

    return { row: 7, col: 7 }; // Center
  };

  return (
    <div className="relative ludo-grid w-full border-4 border-slate-800 rounded-lg overflow-hidden shadow-inner">
      {renderGrid()}
      
      {/* Render Tokens */}
      {players.flatMap(p => p.tokens).filter(t => t.status !== 'FINISHED').map(token => {
        const coords = getTokenCoords(token);
        const isActive = token.color === currentTurn;
        
        return (
          <button
            key={`${token.color}-${token.id}`}
            onClick={() => onTokenClick(token)}
            disabled={!isActive}
            className={`absolute z-10 w-[5%] h-[5%] rounded-full shadow-lg border-2 border-white transition-all duration-300 transform
              ${isActive ? 'hover:scale-125 cursor-pointer ring-2 ring-black/20 animate-pulse' : 'cursor-default opacity-90'}`}
            style={{
              backgroundColor: token.color === 'RED' ? '#ef4444' : token.color === 'BLUE' ? '#3b82f6' : token.color === 'YELLOW' ? '#facc15' : '#22c55e',
              top: `${(coords.row / 15) * 100 + 1.5}%`,
              left: `${(coords.col / 15) * 100 + 1.5}%`,
            }}
          />
        );
      })}
    </div>
  );
};

export default Board;
