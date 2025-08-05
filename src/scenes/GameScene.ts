import Phaser from 'phaser';
import { useGameStore } from '../stores/gameStore';

export class GameScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private tiles: Phaser.GameObjects.TileSprite[] = [];

  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    // Load placeholder sprites
    const placeholder = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
    this.load.image('player', placeholder);
    this.load.image('grass', placeholder);
  }

  create() {
    this.createTilemap();
    this.player = this.add.sprite(160, 120, 'player').setScale(2);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.cameras.main.setBounds(0, 0, 640, 480);
    this.cameras.main.startFollow(this.player);
  }

  private createTilemap() {
    const tileSize = 32;
    const store = useGameStore.getState();
    for (let y = 0; y < store.world.height; y++) {
      for (let x = 0; x < store.world.width; x++) {
        const tile = this.add.tileSprite(
          x * tileSize + tileSize / 2,
          y * tileSize + tileSize / 2,
          tileSize,
          tileSize,
          'grass'
        );
        this.tiles.push(tile);
      }
    }
  }

  update() {
    const speed = 100;
    if (this.cursors.left?.isDown) this.player.x -= speed * this.game.loop.delta / 1000;
    if (this.cursors.right?.isDown) this.player.x += speed * this.game.loop.delta / 1000;
    if (this.cursors.up?.isDown) this.player.y -= speed * this.game.loop.delta / 1000;
    if (this.cursors.down?.isDown) this.player.y += speed * this.game.loop.delta / 1000;
  }
}
