
import { PlayerColor } from './types';

export const TRACK_LENGTH = 52;
export const HOME_STRETCH_LENGTH = 6;

export const START_POSITIONS: Record<PlayerColor, number> = {
  RED: 1,
  BLUE: 14,
  YELLOW: 27,
  GREEN: 40
};

export const HOME_ENTRIES: Record<PlayerColor, number> = {
  RED: 51,
  BLUE: 12,
  YELLOW: 25,
  GREEN: 38
};

// Map logical track index to grid [row, col]
// Grid is 15x15 (0-14)
export const GRID_MAP: Record<number, [number, number]> = {
  // Common track (Partial mapping for brevity, focusing on movement flow)
  // This is a simplified 15x15 board coordinate mapping
};

// Utility to get base coordinates for tokens
export const BASE_POSITIONS: Record<PlayerColor, [number, number][]> = {
  RED: [[1, 1], [1, 4], [4, 1], [4, 4]],
  BLUE: [[1, 10], [1, 13], [4, 10], [4, 13]],
  YELLOW: [[10, 10], [10, 13], [13, 10], [13, 13]],
  GREEN: [[10, 1], [10, 4], [13, 1], [13, 4]]
};

export const COLORS: Record<PlayerColor, string> = {
  RED: '#ef4444',
  BLUE: '#3b82f6',
  YELLOW: '#facc15',
  GREEN: '#22c55e'
};
