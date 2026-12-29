import { test, expect } from "vitest";
import { step, type Car, type Input } from "../src/vehicles/physics";
const off: Input = { gas: false, brake: false, left: false, right: false, hand: false };
const run = (c: Car, i: Partial<Input>, s: number) => { for (let t = 0; t < s * 60; t++) step(c, { ...off, ...i }, 1 / 60); return c; };
const car = (fwd = 0): Car => ({ x: 0, z: 0, yaw: 0, fwd, side: 0 });
test("accelerates forward", () => expect(run(car(), { gas: true }, 2).z).toBeGreaterThan(10));
test("brake then reverse", () => expect(run(car(20), { brake: true }, 3).fwd).toBeLessThan(0));
test("handbrake drifts more", () => {
  const slip = (hand: boolean) => { const c = run(car(25), { right: true, gas: true, hand }, 1); return Math.abs(Math.atan2(c.side, c.fwd)); };
  expect(slip(true)).toBeGreaterThan(slip(false) * 2);
});
