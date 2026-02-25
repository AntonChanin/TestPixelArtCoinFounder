const TILE_SIZE = 16;
const COIN_RADIUS = 6;
const COIN_POSITIONS: [number, number][] = [
  [12, 8], [14, 10], [18, 12], [22, 8], [26, 14], [30, 10], [34, 12],
  [38, 8], [42, 14], [46, 10], [8, 18], [14, 22], [20, 20], [28, 24],
  [36, 18], [44, 22], [16, 14], [24, 16], [32, 20], [40, 16],
];

export default class Coins {
  private scene: Phaser.Scene;
  private coins: Phaser.Physics.Matter.Sprite[] = [];
  private coinTextureKey = 'coin';
  private onCollect: (() => void) | null = null;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  static preload(scene: Phaser.Scene) {
    const g = scene.add.graphics();
    g.fillStyle(0xffdd00, 1);
    g.fillCircle(8, 8, COIN_RADIUS);
    g.lineStyle(2, 0xccaa00, 1);
    g.strokeCircle(8, 8, COIN_RADIUS);
    g.generateTexture('coin', 16, 16);
    g.destroy();
  }

  create(options: { onCollect?: () => void } = {}) {
    this.onCollect = options.onCollect || null;
    const Matter = (Phaser.Physics.Matter as any).Matter;

    for (const [tx, ty] of COIN_POSITIONS) {
      const x = tx * TILE_SIZE + TILE_SIZE / 2;
      const y = ty * TILE_SIZE + TILE_SIZE / 2;
      const body = Matter.Bodies.circle(x, y, COIN_RADIUS, {
        isSensor: true,
        label: 'coin',
      });
      const coin = this.scene.matter.add.sprite(x, y, this.coinTextureKey);
      coin.setExistingBody(body);
      this.coins.push(coin);
    }

    this.scene.matter.world.on(
      'collisionstart',
      (event: { pairs: Array<{ bodyA: { label?: string }; bodyB: { label?: string } }> }) => {
        for (const pair of event.pairs) {
          const { bodyA, bodyB } = pair;
          const labels = [bodyA.label, bodyB.label];
          if (!labels.includes('playerCollider') || !labels.includes('coin')) continue;
          const coinBody = bodyA.label === 'coin' ? bodyA : bodyB;
          const sprite = this.coins.find((c) => c.body === coinBody);
          if (sprite && sprite.active) {
            sprite.destroy();
            this.coins = this.coins.filter((c) => c !== sprite);
            this.onCollect?.();
          }
        }
      }
    );
  }

  get count(): number {
    return this.coins.length;
  }
}
