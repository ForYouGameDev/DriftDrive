export interface Input { gas: boolean; brake: boolean; left: boolean; right: boolean; hand: boolean }
export interface Car { x: number; z: number; yaw: number; fwd: number; side: number }
export const profile = { accel: 12, brake: 24, reverse: 6, maxFwd: 55, maxRev: 10, turn: 2.2, grip: 8, driftGrip: 1.4, drag: 0.25 };

/** Arcade model: velocity is kept in car space, so low lateral grip produces drift. */
export function step(c: Car, i: Input, dt: number, p = profile) {
  if (i.gas) c.fwd += p.accel * dt;
  if (i.brake) c.fwd -= (c.fwd > 0.5 ? p.brake : p.reverse) * dt;
  c.fwd -= c.fwd * (p.drag + (i.hand ? 0.5 : 0)) * dt;
  c.fwd = Math.max(-p.maxRev, Math.min(p.maxFwd, c.fwd));
  const steer = Number(i.right) - Number(i.left);
  const dYaw = steer * p.turn * Math.max(-1, Math.min(1, c.fwd / 12)) * (i.hand ? 1.5 : 1) * dt;
  c.yaw += dYaw;
  // rotate world velocity into the new heading
  const f = c.fwd * Math.cos(dYaw) + c.side * Math.sin(dYaw);
  c.side = c.side * Math.cos(dYaw) - c.fwd * Math.sin(dYaw);
  c.fwd = f;
  c.side *= Math.exp(-(i.hand ? p.driftGrip : p.grip) * dt);
  c.x += (Math.sin(c.yaw) * c.fwd + Math.cos(c.yaw) * c.side) * dt;
  c.z += (Math.cos(c.yaw) * c.fwd - Math.sin(c.yaw) * c.side) * dt;
}
