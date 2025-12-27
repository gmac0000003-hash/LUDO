
export type PlayerColor = 'RED' | 'BLUE' | 'YELLOW' | 'GREEN';

export interface Token {
  id: number;
  color: PlayerColor;
  position: number; // -1 means at base, 0-51 are main track, 52-57 are home stretch
  status: 'BASE' | 'TRACK' | 'HOME_STRETCH' | 'FINISHED';
}

export interface Player {
  color: PlayerColor;
  tokens: Token[];
  isHuman: boolean;
}

export interface GameState {
  players: Player[];
  currentTurn: PlayerColor;
  diceValue: number | null;
  diceRolling: boolean;
  gameStatus: 'WAITING' | 'PLAYING' | 'FINISHED';
  winner: PlayerColor | null;
  lastActionMessage: string;
}
