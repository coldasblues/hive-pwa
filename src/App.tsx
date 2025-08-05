import { useEffect, useRef } from "react";
import { createPhaserGame } from "./phaserGame";
import { GameUI } from "./components/GameUI";

export default function App() {
  const gameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gameRef.current) {
      const game = createPhaserGame(gameRef.current);
      return () => game.destroy(true);
    }
  }, []);

  return (
    <div className="h-screen w-screen bg-gray-900 relative" ref={gameRef}>
      <GameUI />
    </div>
  );
}
