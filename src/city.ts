export function createCity(size: number) {
  const data = [];

  function initialize() {
    for (let x = 0; x < size; x++) {
      const column = [];
      for (let y = 0; y < size; y++) {
        const tile = createTile(x, y);
        column.push(tile);
      }
      data.push(column);
    }
  }

  initialize();

  function update() {
    for (let x = 0; x < size; x++) {
      for (let y = 0; y < size; y++) {
        const tile = data[x][y];
        if (Math.random() > 0.99) {
          switch (tile.buildingId) {
            case undefined:
              tile.buildingId = "building-1";
              break;
            case "building-1":
              tile.buildingId = "building-2";
              break;
            case "building-2":
              tile.buildingId = "building-3";
              break;
          }
        }
      }
    }
  }

  return { size, data, update };
}

function createTile(x: number, y: number) {
  return { x, y, terrainId: "grass", buildingId: undefined };
}
