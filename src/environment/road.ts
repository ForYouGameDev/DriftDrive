import { Scene } from "@babylonjs/core/scene";
import { CreateBox } from "@babylonjs/core/Meshes/Builders/boxBuilder";
import { PBRMaterial } from "@babylonjs/core/Materials/PBR/pbrMaterial";
import { Color3 } from "@babylonjs/core/Maths/math.color";

export function mat(scene: Scene, color: Color3, metallic = 0, roughness = 0.9) {
  const m = new PBRMaterial("m", scene);
  m.albedoColor = color; m.metallic = metallic; m.roughness = roughness;
  return m;
}
export function createRoad(scene: Scene) {
  const add = (w: number, h: number, d: number, x: number, y: number, z: number, m: PBRMaterial) => {
    const b = CreateBox("b", { width: w, height: h, depth: d }, scene);
    b.position.set(x, y, z); b.material = m; return b;
  };
  add(400, 0.1, 2000, 0, -0.2, 800, mat(scene, new Color3(0.08, 0.18, 0.06)));
  add(16, 0.1, 2000, 0, -0.1, 800, mat(scene, new Color3(0.04, 0.04, 0.045), 0, 0.7));
  const paint = mat(scene, new Color3(0.8, 0.8, 0.8));
  const dash = add(0.25, 0.02, 4, 0, -0.04, 0, paint);
  for (let z = 10; z < 1800; z += 10) dash.createInstance("d").position.z = z;
}
