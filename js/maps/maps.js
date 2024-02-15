let solMap = {
    start: 0,
    columns: 12,
    rows: 12,
    size: 50,
    tiles: [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0,
        0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        6, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    getTile: function (col, row) {
        return this.tiles[row * this.columns + col];
    }
};
let voidMap = {
    start: -100,
    columns: 12,
    rows: 12,
    size: 50,
    tiles: [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 6, 0, 0, 0, 0, 0, 1, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0,
        0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 6,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    getTile: function (col, row) {
        return this.tiles[row * this.columns + col];
    }
};
let iceMap = {
    start: -200,
    columns: 12,
    rows: 12,
    size: 50,
    tiles: [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 4, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0,
        0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 6, 0, 0, 0, 3, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
    getTile: function (col, row) {
        return this.tiles[row * this.columns + col];
    }
};
const randomMap = () => {
    let map = [];
    for (let i=0; i < 144; i++){
        if (i >= 0 && i < 12){
            map.push(0)
        } else {
            map.push(Math.floor(Math.random() * 7))
        }
    }
    return map;
}

export const generateMap = async (index) => {
    const prev = document.querySelectorAll(".tile")
    if (prev != null){
        prev.forEach((tile) => { tile.remove()})
    }
    const gameArea = document.getElementById('game-area');
    const fragment = document.createDocumentFragment();
    
    let srcMap = {
        1: solMap,
        2: voidMap,
        3: iceMap,
    }
    let map = srcMap[index];
    // map.tiles = randomMap(); // randomize map instead of using the same map every time

    let t = {
        1: { x: map.start, y: 0 },
        2: { x: map.start - 50, y: 0 },
        3: { x: map.start, y: -50 },
        4: { x: map.start - 50, y: -50 },
        5: { x: map.start, y: -100 },
        6: { x: map.start, y: -200 },
    }

    for (let i = 0; i < map.rows; i++) {
        for (let j = 0; j < map.columns; j++) {
            if (map.getTile(j, i) === 0) continue;
            let tile = document.createElement('div');
            tile.style.width = `${map.size}px`;
            tile.style.height = `${map.size}px`;
            tile.style.position = 'absolute';
            tile.style.top = `${i * map.size}px`;
            tile.style.left = `${j * map.size}px`;

            let tileType = map.getTile(j, i);

            tile.style.backgroundImage = "url('/assets/img/tiles_space.png')";
            if (tileType <= 4) {
                tile.style.backgroundPosition = `${t[tileType].x}px ${t[tileType].y}px`;
            } else {
                tile.style.backgroundPosition = `${t[tileType].x}px ${t[tileType].y}px`;
                tile.style.width = `${map.size * 2}px`;
                tile.style.height = `${map.size * 2}px`;
            }

            tile.classList.add('tile');
            fragment.appendChild(tile);
        }
    }
    gameArea.appendChild(fragment);

}

