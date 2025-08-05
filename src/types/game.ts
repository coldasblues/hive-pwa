export interface Tile {
  id: number;
  x: number;
  y: number;
  type: 'grass' | 'water' | 'stone' | 'tree';
  walkable: boolean;
}

export interface PointOfInterest {
  id: string;
  x: number;
  y: number;
  type: 'npc' | 'item' | 'building' | 'quest';
  name: string;
  description: string;
}

export interface GameState {
  player: {
    x: number;
    y: number;
    inventory: string[];
  };
  world: {
    tiles: Tile[];
    pois: PointOfInterest[];
    width: number;
    height: number;
  };
}
