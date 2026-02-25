class Level {
    level!: Phaser.Tilemaps.Tilemap;
    tileset!: Phaser.Tilemaps.Tileset;
    layers: Map<string, Phaser.Tilemaps.TilemapLayer> = new Map();
    private __props: { scene: Phaser.Scene; key: string; layerNames: string[] };

    constructor(props: { scene: Phaser.Scene; key?: string; layerNames?: string[] }) {
        const { scene, key = 'level', layerNames = [
            'Tile layer root', 'Tile layer second',
        ]} = props;
        this.__props = { scene, key, layerNames };
    }

    applayLayerProps(layer: Phaser.Tilemaps.TilemapLayer, scene: Phaser.Scene, param: {
        properties?: Record<string, number>, collides?: boolean, recalculateFaces?: boolean
    } = { collides: true }) {
        layer.setCollisionByProperty(param);
        scene.matter.world.convertTilemapLayer(layer);  
    }

    associateLayer(name = 'Tile layer root') {
        this.level.setLayer(name);
    }

    create() {
        this.level = this.__props.scene.make.tilemap({ key: this.__props.key });
        const added = this.level.addTilesetImage('tileset', 'tiles', 16, 16, 0, 0);
        this.tileset = added!;
        this.createLayers(this.__props.layerNames);
    }

    createLayers(layerNames: string[], scene: Phaser.Scene = this.__props.scene) {
        layerNames.forEach((name) => {
            const layer = this.level.createLayer(name, this.tileset, 0, 0);
            if (layer) {
                this.layers.set(name, layer);
                this.applayLayerProps(layer, scene);
            }
        });
    }

    update() {}

    makeDanger(_player: unknown) {
        // Optional: add danger logic (e.g. spawn hazards)
    }

    interval(time: number, preload: () => void, done: () => void) {
        preload();
        const interval = setInterval(
            () => {
                done();
            },
        time);
    }
}

export default Level;