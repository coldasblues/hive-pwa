import React, { useState } from 'react';
import { RadialMenu } from './RadialMenu';
import { useGameStore } from '../stores/gameStore';

export const GameUI: React.FC = () => {
  const [isRadialOpen, setIsRadialOpen] = useState(false);
  const [radialPosition, setRadialPosition] = useState({ x: 0, y: 0 });
  const gameState = useGameStore();

  const radialItems = [
    { id: 'talk', label: 'Talk', icon: '💬', action: () => console.log('Talk'), angle: 0 },
    { id: 'examine', label: 'Examine', icon: '🔍', action: () => console.log('Examine'), angle: Math.PI / 2 },
    { id: 'take', label: 'Take', icon: '✋', action: () => console.log('Take'), angle: Math.PI },
    { id: 'use', label: 'Use', icon: '⚡', action: () => console.log('Use'), angle: 3 * Math.PI / 2 }
  ];

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setRadialPosition({ x: e.clientX, y: e.clientY });
    setIsRadialOpen(true);
  };

  return (
    <div className="absolute inset-0 pointer-events-none" onContextMenu={handleRightClick}>
      <div className="absolute top-4 left-4 pointer-events-auto">
        <div className="bg-gray-800 bg-opacity-75 text-white p-2 rounded">
          <div>Player: ({gameState.player.x}, {gameState.player.y})</div>
          <div>Inventory: {gameState.player.inventory.length} items</div>
        </div>
      </div>
      <RadialMenu
        isOpen={isRadialOpen}
        onClose={() => setIsRadialOpen(false)}
        items={radialItems}
        centerX={radialPosition.x}
        centerY={radialPosition.y}
      />
    </div>
  );
};
