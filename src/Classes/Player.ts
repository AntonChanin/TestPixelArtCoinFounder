class Player extends Phaser.Physics.Matter.Sprite {
    inputKeys: any;
    speed = 1;

    constructor(data: {
        scene: Phaser.Scene,
        x: number;
        y: number;
        texture: string;
        frame: string;
    }) {
        const { scene, x, y, texture, frame } = data;
        super(scene.matter.world, x, y, texture, frame);
        this.scene.add.existing(this);

        const Matter = (Phaser.Physics.Matter as any).Matter;
        const playerCollider = Matter.Bodies.circle(this.x, this.y, 8, { isSensor: false, label: 'playerCollider' });
        const playerSensor = Matter.Bodies.circle(this.x, this.y, 16, { isSensor: true, label: 'playerSensor' });
        const compounedBody = Matter.Body.create({
            parts: [playerCollider, playerSensor],
            frictionAir: 0.35,
        });
        this.setExistingBody(compounedBody);
        this.setFixedRotation();
    }

    static preload(scene: Phaser.Scene) {
        scene.load.atlas('player-character', 'assets/player-character.png', 'assets/player-character_atlas.json');
        scene.load.animation('player-character_anim', 'assets/player-character_anim.json');
    }

    get velocity() {
        const b = this.body;
        return b ? b.velocity : { x: 0, y: 0 };
    }

    create() {
        this.inputKeys = this.scene!.input!.keyboard!.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
        });
    }

    
    update() {
        this.speed = 2.5;
        const playerVelocity = new Phaser.Math.Vector2();
        console.log(this.inputKeys.left.isDown)

        if (this.inputKeys.left.isDown) {
            playerVelocity.x = -1;
        } else if (this.inputKeys.right.isDown) {
            playerVelocity.x = 1;
        } else if (this.inputKeys.up.isDown) {
            playerVelocity.y = -1;
        } else if (this.inputKeys.down.isDown) {
            playerVelocity.y = 1;
        }
        
        playerVelocity.normalize();
        playerVelocity.scale(this.speed);
        this.setVelocity(playerVelocity.x, playerVelocity.y);
        this.getAnimByVelocity();
    }

    /**
     *  anim by current velocity
     */
    getAnimByVelocity() {
        const v = this.velocity;
        if (Math.abs(v.x) > 0.1 || Math.abs(v.y) > 0.1) {
            this.anims.play('player-character_walk', true);
        } else {
            this.anims.play('player-character_idle', true);
        }
    }
}

export default Player;