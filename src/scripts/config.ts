import PhaserMatterCollisionPlugin from 'phaser-matter-collision-plugin';

import RootScene from '../scenes/root';

export const config = {
    width: 512,
    height: 512,
    backgroundColor: '#333333',
    type: Phaser.AUTO,
    parent: 'game',
    //canvas: document.getElementById('game-canvas') as HTMLCanvasElement,
    scene: [ RootScene ],
    scale: {
        zoom: 2
    },
    physics: {
        default: 'matter',
        matter: {
            debug: true,
            gravity: { x: 0, y: 0 },
        },
        plugins: {
            scene: [
                {
                    plugin: PhaserMatterCollisionPlugin,
                    key: 'matterCollision',
                    mapping: 'matterCollision',
                }
            ],
        }
    }
}