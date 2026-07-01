import * as THREE from "three";

const RADIAN = Math.PI / 180;
const LEFT_MOUSE_BUTTON = 0;
const RIGHT_MOUSE_BUTTON = 2;
const INITIAL_DISTANCE = 20;
const INITIAL_AZIMUTH = 45;

export const createCamera = () => {
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );

  let distance = INITIAL_DISTANCE;

  let isMouseDown = false;
  let currentMouseButton = null;
  let lastMousePosition = { x: 0, y: 0 };
  let lastDelta = { x: 0, y: 0 };

  let offset = { x: 0, y: 0, z: 0 };
  let prevMousePosition = { x: 0, y: 0 };

  const panRight = new THREE.Vector3();
  const panForward = new THREE.Vector3();

  const updateCamera = (angleX = lastDelta.x, angleY = lastDelta.y) => {
    camera.position.x = offset.x + distance * Math.cos(RADIAN * angleX);
    camera.position.y =
      offset.y + distance * Math.sin(RADIAN * (angleY + INITIAL_AZIMUTH));
    camera.position.z = offset.z + distance * Math.sin(RADIAN * angleX);
    camera.lookAt(offset.x, offset.y, offset.z);
  };

  updateCamera();

  document.addEventListener("mousedown", (event) => {
    if (
      event.button !== LEFT_MOUSE_BUTTON &&
      event.button !== RIGHT_MOUSE_BUTTON
    )
      return;
    isMouseDown = true;
    currentMouseButton = event.button;
    if (event.button === LEFT_MOUSE_BUTTON) {
      lastMousePosition = { x: event.clientX, y: event.clientY };
    }
    if (event.button === RIGHT_MOUSE_BUTTON) {
      prevMousePosition = { x: event.clientX, y: event.clientY };
    }
  });

  document.addEventListener("mouseup", (event) => {
    if (
      event.button !== LEFT_MOUSE_BUTTON &&
      event.button !== RIGHT_MOUSE_BUTTON
    )
      return;
    isMouseDown = false;
    currentMouseButton = null;
    if (event.button === LEFT_MOUSE_BUTTON) {
      lastDelta = {
        x: (lastDelta.x + lastMousePosition.x - event.clientX) % 360,
        y: (lastDelta.y + lastMousePosition.y - event.clientY) % 360,
      };
    }
  });

  document.addEventListener("mousemove", (event) => {
    if (!isMouseDown) return;
    if (currentMouseButton === LEFT_MOUSE_BUTTON) {
      const angleX = lastMousePosition.x - event.clientX + lastDelta.x;
      const angleY = lastMousePosition.y - event.clientY + lastDelta.y;
      updateCamera(angleX, angleY);
    }

    if (currentMouseButton === RIGHT_MOUSE_BUTTON) {
      const deltaX = (event.clientX - prevMousePosition.x) * 0.1;
      const deltaY = (event.clientY - prevMousePosition.y) * 0.1;

      const azimuth = RADIAN * lastDelta.x;
      panForward.set(-Math.cos(azimuth), 0, -Math.sin(azimuth));
      panRight.set(-Math.sin(azimuth), 0, Math.cos(azimuth));

      offset.x += panRight.x * deltaX + panForward.x * deltaY;
      offset.z += panRight.z * deltaX + panForward.z * deltaY;

      prevMousePosition = { x: event.clientX, y: event.clientY };

      updateCamera();
    }
  });

  // Scroll

  document.addEventListener("wheel", (event) => {
    distance += event.deltaY * 0.01;
    updateCamera();
  });

  return camera;
};
