import React, { useState, useEffect } from 'react';

interface RadialMenuItem {
  id: string;
  label: string;
  icon: string;
  action: () => void;
  angle: number;
}

interface RadialMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: RadialMenuItem[];
  centerX: number;
  centerY: number;
}

export const RadialMenu: React.FC<RadialMenuProps> = ({
  isOpen,
  onClose,
  items,
  centerX,
  centerY
}) => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const radius = 120;
  const itemSize = 60;

  useEffect(() => { if (!isOpen) setSelectedItem(null); }, [isOpen]);

  const handleItemClick = (item: RadialMenuItem) => { item.action(); onClose(); };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!isOpen) return;
    const itemCount = items.length;
    const angleStep = (2 * Math.PI) / itemCount;
    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        setSelectedItem(items[Math.floor((Math.PI / 2) / angleStep)]?.id ?? null);
        break;
      case 'ArrowDown':
        e.preventDefault();
        setSelectedItem(items[Math.floor((3 * Math.PI / 2) / angleStep)]?.id ?? null);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        setSelectedItem(items[Math.floor(Math.PI / angleStep)]?.id ?? null);
        break;
      case 'ArrowRight':
        e.preventDefault();
        setSelectedItem(items[0]?.id ?? null);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (selectedItem) {
          const item = items.find(i => i.id === selectedItem);
          if (item) handleItemClick(item);
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedItem, items]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      <div
        className="absolute"
        style={{
          left: centerX - radius,
          top: centerY - radius,
          width: radius * 2,
          height: radius * 2
        }}
      >
        <div
          className="absolute w-4 h-4 bg-white rounded-full border-2 border-gray-800"
          style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
        />
        {items.map((item, index) => {
          const angle = (index * 2 * Math.PI) / items.length;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const isSelected = selectedItem === item.id;
          return (
            <button
              key={item.id}
              className={`absolute w-16 h-16 rounded-full border-2 transition-all duration-200
                flex items-center justify-center text-white font-bold text-sm
                ${isSelected ? 'bg-blue-500 border-blue-300 scale-110' : 'bg-gray-700 border-gray-500 hover:bg-gray-600'}`}
              style={{
                left: `calc(50% + ${x}px - 32px)`,
                top: `calc(50% + ${y}px - 32px)`,
                transform: `rotate(${angle}rad)`
              }}
              onClick={() => handleItemClick(item)}
              onMouseEnter={() => setSelectedItem(item.id)}
            >
              <span className="transform" style={{ rotate: `-${angle}rad` }}>
                {item.icon}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
