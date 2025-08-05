import { create } from 'zustand';
import { GameState } from '../types/game';

export const useGameStore = create<GameState>(() => ({
  player: {
    x: 5,
    y: 5,
    inventory: []
  },
  world: {
    tiles: [],
    pois: [],
    width: 20,
    height: 15
  }
}));
