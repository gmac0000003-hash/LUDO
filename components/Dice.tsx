
import React from 'react';
import { PlayerColor } from '../types';

interface DiceProps {
  value: number | null;
  rolling: boolean;
  onClick: () => void;
  disabled: boolean;
  color: PlayerColor;
}

const Dice: React.FC<DiceProps> = ({ value, rolling, onClick, disabled, color }) => {
  const diceColor = color === 'RED' ? 'bg-red-500' : color === 'BLUE' ? 'bg-blue-500' : color === 'YELLOW' ? 'bg-yellow-400' : 'bg-green-500';

  const renderDots = (num: number) => {
    const dotsMap: Record<number, number[]> = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8],
    };
    
    return Array.from({ length: 9 }).map((_, i) => (
      <div 
        key={i} 
        className={`w-1.5 h-1.5 rounded-full ${dotsMap[num].includes(i) ? 'bg-white' : 'bg-transparent'}`} 
      />
    ));
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-20 h-20 rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-200
        ${rolling ? 'animate-spin scale-110' : 'hover:scale-105 active:scale-95'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${diceColor}
      `}
    >
      <div className="grid grid-cols-3 grid-rows-3 gap-1 w-10 h-10">
        {value && !rolling ? renderDots(value) : (
          <div className="col-span-3 row-span-3 flex items-center justify-center">
            <span className="text-white/40 font-black text-2xl">?</span>
          </div>
        )}
      </div>
    </button>
  );
};

export default Dice;
