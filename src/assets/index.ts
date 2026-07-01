import * as THREE from "three";

const geometry = new THREE.BoxGeometry(1, 1, 1);

const assets: Record<string, (x: number, y: number) => any> = {
  grass: (x, y) => {
    const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, 0, y);
    mesh.userData = { id: "grass" };
    return mesh;
  },
  "building-1": (x, y) => {
    const material = new THREE.MeshStandardMaterial({ color: 0x777777 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, 1, y);
    mesh.userData = { id: "building-1" };
    return mesh;
  },
  "building-2": (x, y) => {
    const material = new THREE.MeshStandardMaterial({ color: 0x777777 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(1, 2, 1);
    mesh.position.set(x, 1.5, y);
    mesh.userData = { id: "building-2" };
    return mesh;
  },
  "building-3": (x, y) => {
    const material = new THREE.MeshStandardMaterial({ color: 0x777777 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(1, 3, 1);
    mesh.position.set(x, 2, y);
    mesh.userData = { id: "building-3" };
    return mesh;
  },
};

export function createAssetInstance(assetId: string, x: number, y: number) {
  if (assetId in assets) {
    return assets[assetId](x, y);
  }
  return undefined;
}
