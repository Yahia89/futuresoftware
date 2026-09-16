/** Local, time-based spring state; never drives a React render. */
export function createPointer() {
  const target = { x: 0.5, y: 0.5, strength: 0 };
  const current = { x: 0.5, y: 0.5, vx: 0, vy: 0, strength: 0 };
  let entered = false;

  return {
    move(x: number, y: number) {
      if (!entered) {
        current.x = x;
        current.y = y;
        current.vx = 0;
        current.vy = 0;
        entered = true;
      }
      target.x = x;
      target.y = y;
      target.strength = 1;
    },
    leave() { target.strength = 0; entered = false; },
    reset() {
      target.strength = 0;
      current.strength = 0;
      current.vx = 0;
      current.vy = 0;
      entered = false;
    },
    step(seconds: number) {
      // Emil's physical spring: mass 1, stiffness 100, damping 10.
      // Substeps keep integration stable across a 30 fps render cap.
      const steps = Math.max(1, Math.ceil(seconds / (1 / 120)));
      const dt = Math.min(seconds, 0.05) / steps;
      for (let i = 0; i < steps; i++) {
        current.vx += ((target.x - current.x) * 100 - current.vx * 10) * dt;
        current.vy += ((target.y - current.y) * 100 - current.vy * 10) * dt;
        current.x += current.vx * dt;
        current.y += current.vy * dt;
      }
      current.strength += (target.strength - current.strength) * (1 - Math.exp(-seconds * 5));
      return current;
    },
  };
}
