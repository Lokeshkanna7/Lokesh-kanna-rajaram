export const radius = 1.38;
export const origin = { x: 0, z: 8 };
export const bounds = 31;
export const timeStep = 1 / 120;

export function integrate(ball, input, dt) {
  const x = Number(input.has('right')) - Number(input.has('left'));
  const z = Number(input.has('back')) - Number(input.has('forward'));
  const strength = Math.hypot(x,z) || 1;
  const drag = Math.exp(-(x || z ? 2 : 5) * dt);
  ball.vx = ball.vx * drag + x / strength * 19 * dt;
  ball.vz = ball.vz * drag + z / strength * 19 * dt;
  const limit = bounds - radius;
  const nextX = ball.x + ball.vx * dt;
  const nextZ = ball.z + ball.vz * dt;
  ball.x = Math.max(-limit,Math.min(limit,nextX));
  ball.z = Math.max(-limit,Math.min(limit,nextZ));
  if (nextX !== ball.x) ball.vx *= -.28;
  if (nextZ !== ball.z) ball.vz *= -.28;
}

export const newBall = () => ({ ...origin, vx:0, vz:0 });
