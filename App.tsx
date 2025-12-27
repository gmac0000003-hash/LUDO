
import React, { useState, useEffect, useCallback } from 'react';
import { PlayerColor, GameState, Player, Token } from './types';
import Board from './components/Board';
import Dice from './components/Dice';

const INITIAL_STATE: GameState = {
  players: [
    { color: 'RED', isHuman: true, tokens: Array.from({ length: 4 }, (_, i) => ({ id: i, color: 'RED', position: -1, status: 'BASE' })) },
    { color: 'BLUE', isHuman: true, tokens: Array.from({ length: 4 }, (_, i) => ({ id: i, color: 'BLUE', position: -1, status: 'BASE' })) },
    { color: 'YELLOW', isHuman: true, tokens: Array.from({ length: 4 }, (_, i) => ({ id: i, color: 'YELLOW', position: -1, status: 'BASE' })) },
    { color: 'GREEN', isHuman: true, tokens: Array.from({ length: 4 }, (_, i) => ({ id: i, color: 'GREEN', position: -1, status: 'BASE' })) },
  ],
  currentTurn: 'RED',
  diceValue: null,
  diceRolling: false,
  gameStatus: 'PLAYING',
  winner: null,
  lastActionMessage: 'Red starts the game!'
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);

  const rollDice = useCallback(() => {
    if (gameState.diceRolling || gameState.diceValue !== null) return;

    setGameState(prev => ({ ...prev, diceRolling: true }));

    setTimeout(() => {
      const val = Math.floor(Math.random() * 6) + 1;
      setGameState(prev => {
        const canMove = checkPossibleMoves(prev.players.find(p => p.color === prev.currentTurn)!, val);
        let msg = `${prev.currentTurn} rolled a ${val}!`;
        if (!canMove) {
          msg += " No moves possible. Turn skips.";
        }
        return {
          ...prev,
          diceValue: val,
          diceRolling: false,
          lastActionMessage: msg
        };
      });
    }, 600);
  }, [gameState]);

  const checkPossibleMoves = (player: Player, dice: number): boolean => {
    return player.tokens.some(token => {
      if (token.status === 'BASE' && dice === 6) return true;
      if (token.status === 'TRACK' || token.status === 'HOME_STRETCH') {
        if (token.status === 'HOME_STRETCH' && token.position + dice > 5) return false;
        return true;
      }
      return false;
    });
  };

  const nextTurn = (prevColor: PlayerColor, rolledSix: boolean) => {
    const colors: PlayerColor[] = ['RED', 'BLUE', 'YELLOW', 'GREEN'];
    if (rolledSix) return prevColor; // Get another turn if rolled a six
    const currentIndex = colors.indexOf(prevColor);
    return colors[(currentIndex + 1) % 4];
  };

  const handleTokenClick = (token: Token) => {
    if (gameState.diceRolling || gameState.diceValue === null) return;
    if (token.color !== gameState.currentTurn) return;

    const dice = gameState.diceValue;
    let newStatus = token.status;
    let newPos = token.position;

    if (token.status === 'BASE') {
      if (dice === 6) {
        newStatus = 'TRACK';
        newPos = 0; // Relative starting position
      } else return;
    } else if (token.status === 'TRACK') {
      newPos += dice;
      if (newPos > 51) {
          // Simplified: transitioning to home stretch
          // In a real ludo game, we check the specific entry point
          // For this PWA demo, we'll keep it smooth
          newStatus = 'HOME_STRETCH';
          newPos = newPos - 52;
      }
    } else if (token.status === 'HOME_STRETCH') {
      if (newPos + dice === 6) {
        newStatus = 'FINISHED';
        newPos = 100;
      } else if (newPos + dice < 6) {
        newPos += dice;
      } else return;
    }

    // Apply move
    setGameState(prev => {
      const nextPlayers = prev.players.map(p => {
        if (p.color === prev.currentTurn) {
          return {
            ...p,
            tokens: p.tokens.map(t => t.id === token.id ? { ...t, position: newPos, status: newStatus } : t)
          };
        }
        return p;
      });

      // Check collision (simplified)
      // Real ludo would check other players' track positions

      const isGameOver = nextPlayers.find(p => p.color === prev.currentTurn)?.tokens.every(t => t.status === 'FINISHED');
      const rolledSix = dice === 6;

      return {
        ...prev,
        players: nextPlayers,
        currentTurn: isGameOver ? prev.currentTurn : nextTurn(prev.currentTurn, rolledSix),
        diceValue: null,
        gameStatus: isGameOver ? 'FINISHED' : 'PLAYING',
        winner: isGameOver ? prev.currentTurn : null,
        lastActionMessage: isGameOver ? `${prev.currentTurn} WINS!` : `${nextTurn(prev.currentTurn, rolledSix)}'s turn.`
      };
    });
  };

  useEffect(() => {
    if (gameState.diceValue !== null && !checkPossibleMoves(gameState.players.find(p => p.color === gameState.currentTurn)!, gameState.diceValue)) {
      const timer = setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          diceValue: null,
          currentTurn: nextTurn(prev.currentTurn, false),
          lastActionMessage: `No moves for ${prev.currentTurn}. ${nextTurn(prev.currentTurn, false)}'s turn.`
        }));
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [gameState.diceValue, gameState.currentTurn]);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="bg-white p-4 rounded-2xl shadow-xl w-full max-w-lg">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">LUDO MASTER</h1>
          <div className="flex gap-2">
            {['RED', 'BLUE', 'YELLOW', 'GREEN'].map((c) => (
              <div 
                key={c}
                className={`w-4 h-4 rounded-full border-2 ${gameState.currentTurn === c ? 'scale-125 border-slate-800' : 'border-transparent opacity-50'}`}
                style={{ backgroundColor: c === 'RED' ? '#ef4444' : c === 'BLUE' ? '#3b82f6' : c === 'YELLOW' ? '#facc15' : '#22c55e' }}
              />
            ))}
          </div>
        </div>

        <Board players={gameState.players} onTokenClick={handleTokenClick} currentTurn={gameState.currentTurn} />

        <div className="mt-6 flex flex-col items-center gap-4">
          <p className="text-sm font-semibold text-slate-500 bg-slate-100 px-4 py-1 rounded-full text-center">
            {gameState.lastActionMessage}
          </p>
          
          <Dice 
            value={gameState.diceValue} 
            rolling={gameState.diceRolling} 
            onClick={rollDice} 
            disabled={gameState.diceValue !== null || gameState.gameStatus === 'FINISHED'}
            color={gameState.currentTurn}
          />
        </div>
      </div>

      {gameState.gameStatus === 'FINISHED' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-3xl text-center shadow-2xl animate-bounce">
            <h2 className="text-4xl font-black mb-2" style={{ color: gameState.winner === 'RED' ? '#ef4444' : gameState.winner === 'BLUE' ? '#3b82f6' : gameState.winner === 'YELLOW' ? '#facc15' : '#22c55e' }}>
              {gameState.winner} WINS!
            </h2>
            <p className="text-slate-600 mb-6">Congratulations, Champion!</p>
            <button 
              onClick={() => setGameState(INITIAL_STATE)}
              className="px-8 py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
