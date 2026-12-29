import type { Input } from "../vehicles/physics";
export function createInput(): Input {
  const s: Input = { gas: false, brake: false, left: false, right: false, hand: false };
  const keys: Record<string, keyof Input> = { ArrowUp: "gas", ArrowDown: "brake", ArrowLeft: "left", ArrowRight: "right", Space: "hand" };
  addEventListener("keydown", e => { const k = keys[e.code]; if (k) s[k] = true; });
  addEventListener("keyup", e => { const k = keys[e.code]; if (k) s[k] = false; });
  document.querySelectorAll<HTMLButtonElement>("button[data-k]").forEach(b => {
    const k = b.dataset.k as keyof Input;
    b.onpointerdown = e => { b.setPointerCapture(e.pointerId); s[k] = true; };
    b.onpointerup = b.onpointercancel = () => { s[k] = false; };
  });
  addEventListener("blur", () => Object.keys(s).forEach(k => (s[k as keyof Input] = false)));
  return s;
}
