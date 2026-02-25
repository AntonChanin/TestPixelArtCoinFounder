import Player from '../Classes/Player';
import Level from '../Classes/Level';
import Coins from '../Classes/Coins';

export default class RootScene extends Phaser.Scene {
  player!: Player;
  level: Map<string, Level> = new Map();
  coins!: Coins;
  coinsCollected = 0;
  scoreText!: Phaser.GameObjects.Text;

  constructor() {
    super('RootScene');
  }

  preload() {
    Player.preload(this);
    Coins.preload(this);
    this.load.image('tiles', 'assets/tileset.png');
    this.load.tilemapTiledJSON('level', 'assets/level.json');
  }

  create() {
    this.level.set('level', new Level({ scene: this }));
    this.level.get('level')!.create();

    this.player = new Player({
      scene: this,
      x: 250,
      y: 250,
      texture: 'player-character',
      frame: 'player-character_idle',
    });
    this.player.create();

    this.coins = new Coins(this);
    
    this.coins.create({
      onCollect: () => {
        this.coinsCollected++;
        this.scoreText.setText('Монетки: ' + this.coinsCollected);
      },
    });

    this.scoreText = this.add.text(16, 16, 'Монетки: 0', {
      fontSize: 18,
      fontFamily: 'system-ui, sans-serif',
      color: '#fff',
      backgroundColor: '#000',
    });
    this.scoreText.setPadding(8, 4);
    this.scoreText.setScrollFactor(0);

    this.level.get('level')!.update();
    this.level.get('level')!.interval(
      6000,
      () => this.level.get('level')!.associateLayer(),
      () => this.level.get('level')!.makeDanger(this.player)
    );

    this.cameras.main.setBounds(0, 0, this.level.get('level')!.level.widthInPixels, this.level.get('level')!.level.heightInPixels);
    this.cameras.main.startFollow(this.player);
  }

  update(): void {
    this.player.update();
  }
}
