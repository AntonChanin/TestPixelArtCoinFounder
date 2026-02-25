(function () {
  'use strict';

  const TILE_SIZE = 16;
  const PLAYER_SPEED = 120;
  const COIN_COUNT = 20;

  function preload() {
    this.load.tilemapTiledJSON('level', 'assets/level.json');
    this.load.image('tiles', 'assets/tileset.png');
    this.load.atlas(
      'player-character',
      'assets/player-character.png',
      'assets/player-character_atlas.json'
    );
    this.load.animation(
      'player-character_anim',
      'assets/player-character_anim.json'
    );
  }

  function create() {
    const map = this.make.tilemap({ key: 'level' });
    map.addTilesetImage('tileset', 'tiles');
    const layer1 = map.createLayer('Tile layer root', 'tiles', 0, 0);
    const layer2 = map.createLayer('Tile layer second', 'tiles', 0, 0);
    if (layer1) layer1.setCollisionByProperty({ collides: true });
    if (layer2) layer2.setCollisionByProperty({ collides: true });

    const startX = 10 * TILE_SIZE + TILE_SIZE / 2;
    const startY = 10 * TILE_SIZE + TILE_SIZE / 2;
    this.player = this.physics.add.sprite(
      startX,
      startY,
      'player-character',
      'player-character_idle'
    );
    this.player.setCollideWorldBounds(true);
    this.player.setSize(10, 12);
    this.player.setOffset(3, 2);
    this.anims.play('player-character_idle', this.player);

    this.physics.add.collider(this.player, layer1);
    this.physics.add.collider(this.player, layer2);

    const coinGraphics = this.add.graphics();
    coinGraphics.fillStyle(0xffdd00, 1);
    coinGraphics.fillCircle(8, 8, 6);
    coinGraphics.lineStyle(2, 0xccaa00, 1);
    coinGraphics.strokeCircle(8, 8, 6);
    coinGraphics.generateTexture('coin', 16, 16);
    coinGraphics.destroy();

    this.coins = this.physics.add.group();
    const coinPositions = [
      [12, 8], [14, 10], [18, 12], [22, 8], [26, 14], [30, 10], [34, 12],
      [38, 8], [42, 14], [46, 10], [8, 18], [14, 22], [20, 20], [28, 24],
      [36, 18], [44, 22], [16, 14], [24, 16], [32, 20], [40, 16]
    ];
    for (let i = 0; i < COIN_COUNT && i < coinPositions.length; i++) {
      const [tx, ty] = coinPositions[i];
      const x = tx * TILE_SIZE + TILE_SIZE / 2;
      const y = ty * TILE_SIZE + TILE_SIZE / 2;
      const coin = this.coins.create(x, y, 'coin');
      coin.setOrigin(0.5, 0.5);
    }

    this.physics.add.overlap(
      this.player,
      this.coins,
      function (player, coin) {
        coin.destroy();
        this.coinsCollected++;
        this.scoreText.setText('Монетки: ' + this.coinsCollected);
      },
      null,
      this
    );

    this.coinsCollected = 0;
    this.scoreText = this.add.text(16, 16, 'Монетки: 0', {
      fontSize: 20,
      fontFamily: 'system-ui, sans-serif',
      color: '#fff',
      backgroundColor: '#000'
    });
    this.scoreText.setPadding(8, 4);
    this.scoreText.setScrollFactor(0);

    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

    this.cursors = this.input.keyboard.createCursorKeys();
  }

  function update() {
    const body = this.player.body;
    const moving = this.cursors.left.isDown || this.cursors.right.isDown ||
                  this.cursors.up.isDown || this.cursors.down.isDown;

    if (this.cursors.left.isDown) {
      body.setVelocityX(-PLAYER_SPEED);
      this.player.setFlipX(true);
    } else if (this.cursors.right.isDown) {
      body.setVelocityX(PLAYER_SPEED);
      this.player.setFlipX(false);
    } else {
      body.setVelocityX(0);
    }
    if (this.cursors.up.isDown) {
      body.setVelocityY(-PLAYER_SPEED);
    } else if (this.cursors.down.isDown) {
      body.setVelocityY(PLAYER_SPEED);
    } else {
      body.setVelocityY(0);
    }

    if (moving && this.player.anims.currentAnim?.key !== 'player-character_walk') {
      this.anims.play('player-character_walk', this.player);
    } else if (!moving && this.player.anims.currentAnim?.key !== 'player-character_idle') {
      this.anims.play('player-character_idle', this.player);
    }
  }

  const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: 800,
    height: 512,
    pixelArt: true,
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false
      }
    },
    scene: {
      preload: preload,
      create: create,
      update: update
    }
  };

  new Phaser.Game(config);
})();
