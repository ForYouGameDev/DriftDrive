import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { CreateBox } from "@babylonjs/core/Meshes/Builders/boxBuilder";
import { CreateCylinder } from "@babylonjs/core/Meshes/Builders/cylinderBuilder";
import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Color3 } from "@babylonjs/core/Maths/math.color";
import "@babylonjs/core/Meshes/instancedMesh";
import { createRoad, mat } from "../environment/road";
import { createInput } from "../ui/input";
import { step, type Car } from "../vehicles/physics";

const engine = new Engine(document.querySelector<HTMLCanvasElement>("#c")!, true);
const scene = new Scene(engine);
new HemisphericLight("h", new Vector3(0, 1, 0), scene).intensity = 0.8;
new DirectionalLight("s", new Vector3(-0.4, -1, 0.3), scene).intensity = 2;
createRoad(scene);

const root = new TransformNode("car", scene);
const paint = mat(scene, new Color3(0.6, 0.02, 0.02), 0.6, 0.35);
paint.clearCoat.isEnabled = true;
for (const [w, h, d, y, z] of [[1.9, 0.5, 4.2, 0.6, 0], [1.6, 0.45, 1.9, 1.05, -0.3]]) {
  const b = CreateBox("body", { width: w, height: h, depth: d }, scene);
  b.position.set(0, y, z); b.material = paint; b.parent = root;
}
const tyre = mat(scene, new Color3(0.01, 0.01, 0.01));
for (const x of [-0.95, 0.95]) for (const z of [-1.4, 1.4]) {
  const w = CreateCylinder("w", { diameter: 0.72, height: 0.32 }, scene);
  w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); w.material = tyre; w.parent = root;
}

const cam = new FreeCamera("cam", new Vector3(0, 4, -10), scene);
const input = createInput();
const car: Car = { x: 4, z: 0, yaw: 0, fwd: 0, side: 0 };
const hud = document.querySelector("#hud")!;
engine.runRenderLoop(() => {
  const dt = Math.min(engine.getDeltaTime() / 1000, 0.05);
  step(car, input, dt);
  root.position.set(car.x, 0, car.z); root.rotation.y = car.yaw;
  cam.position.set(car.x - Math.sin(car.yaw) * 10, 4, car.z - Math.cos(car.yaw) * 10);
  cam.setTarget(new Vector3(car.x, 1, car.z));
  const gear = car.fwd < -0.5 ? "R" : car.fwd < 0.5 ? "N" : String(Math.min(5, 1 + Math.floor(car.fwd / 11)));
  hud.textContent = `${Math.round(Math.abs(car.fwd) * 3.6)} km/h · ${gear}`;
  scene.render();
});
addEventListener("resize", () => engine.resize());
