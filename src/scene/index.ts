import * as THREE from "three";
import { createCamera } from "@/scene/camera";
import { createAssetInstance } from "@/assets";

const buildingGeometry = new THREE.BoxGeometry(1, 1, 1);
const buildingMaterial = new THREE.MeshStandardMaterial({ color: 0x777777 });
const buildingMesh = new THREE.Mesh(buildingGeometry, buildingMaterial);

export const createScene = () => {
  const renderTarget = document.getElementById("app")!;
  const scene = new THREE.Scene();

  const getSize = () => ({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const { width, height } = getSize();

  const camera = createCamera();
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(width, height);
  renderTarget.appendChild(renderer.domElement);

  window.addEventListener("resize", () => {
    const { width, height } = getSize();
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw();
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const ambientLight = new THREE.AmbientLight(0xffffff, 1);
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
  directionalLight.position.set(1, 1, 0);

  scene.add(ambientLight);
  scene.add(directionalLight);
  scene.background = new THREE.Color(0xb2beb5);

  let meshes: THREE.Mesh<
    THREE.BoxGeometry,
    THREE.MeshStandardMaterial,
    THREE.Object3DEventMap
  >[][] = [];

  let buildingMeshes: (THREE.Mesh<
    THREE.BoxGeometry,
    THREE.MeshStandardMaterial,
    THREE.Object3DEventMap
  > | null)[][] = [];

  function initialize(city) {
    for (let x = 0; x < city.size; x++) {
      const column = [];
      const buildingColumn = [];
      for (let z = 0; z < city.size; z++) {
        // Grass
        const terrainId = city.data[x][z].terrainId;
        const mesh = createAssetInstance(terrainId, x, z);
        scene.add(mesh);
        column.push(mesh);

        // Building
        const tile = city.data[x][z];
        if (tile.buildingId) {
          const buildingMesh = createAssetInstance(tile.buildingId, x, z);
          scene.add(buildingMesh);
          buildingColumn.push(buildingMesh);
        } else {
          buildingColumn.push(undefined);
        }
      }
      meshes.push(column);
      buildingMeshes.push(buildingColumn);
    }
  }

  function update(city) {
    for (let x = 0; x < city.size; x++) {
      for (let z = 0; z < city.size; z++) {
        const currentBuildingMesh = buildingMeshes[x][z];
        const tile = city.data[x][z];

        if (currentBuildingMesh?.userData.id !== tile.buildingId) {
          if (!currentBuildingMesh) {
            scene.remove(currentBuildingMesh);
          }
          const newBuildingMesh = createAssetInstance(tile.buildingId, x, z);
          buildingMeshes[x][z] = newBuildingMesh;
          scene.add(newBuildingMesh);
        }
      }
    }
  }

  function draw() {
    renderer.render(scene, camera);
  }

  function start() {
    renderer.setAnimationLoop(draw);
  }
  function stop() {
    renderer.setAnimationLoop(null);
  }

  return {
    start,
    stop,
    initialize,
    update,
  };
};
