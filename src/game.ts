import { createScene } from "@/scene/index.ts";
import { createCity } from "@/city.ts";

export const createGame = () => {
  const city = createCity(10);
  const scene = createScene();
  scene.initialize(city);
  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  const game = {
    update: () => {
      city.update();
      scene.update(city);
    },
  };

  setInterval(() => {
    game.update();
  }, 1000);

  scene.start();

  return game;
};
