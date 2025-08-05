import Phaser from "phaser";
import { GameScene } from "./scenes/GameScene";

export const createPhaserGame = (container: HTMLDivElement) => {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    width: window.innerWidth,
    height: window.innerHeight,
    pixelArt: true,
    scene: GameScene,
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 0 },
        debug: false
      }
    }
  });
};
