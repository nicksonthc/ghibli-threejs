export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const ease = x => { const t = clamp(x); return t * t * (3 - 2 * t); };

export function seededRandom(seed = 1) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ state >>> 15, 1 | state);
    t ^= t + Math.imul(t ^ t >>> 7, 61 | t);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// Strictly increasing absolute times; scalar or equally sized vector values.
export function createTrack(keys) {
  if (!Array.isArray(keys) || keys.length === 0) throw new Error('Track needs keys');
  const vector = Array.isArray(keys[0][1]);
  const size = vector ? keys[0][1].length : 1;
  const valid = value => vector
    ? Array.isArray(value) && value.length === size && value.every(Number.isFinite)
    : Number.isFinite(value);
  if (!size || keys.some(([t, value], i) =>
    !Number.isFinite(t) || !valid(value) || (i > 0 && t <= keys[i - 1][0]))) {
    throw new Error('Track requires finite matching values and increasing times');
  }
  const samples = keys.map(([t, v]) => [t, vector ? [...v] : v]);
  const clone = v => vector ? [...v] : v;
  return time => {
    if (!Number.isFinite(time)) throw new Error('Time must be finite');
    if (time <= samples[0][0]) return clone(samples[0][1]);
    for (let i = 1; i < samples.length; i++) {
      const [end, b] = samples[i], [start, a] = samples[i - 1];
      if (time <= end) {
        const u = ease((time - start) / (end - start));
        return vector ? a.map((v, j) => v + (b[j] - v) * u) : a + (b - a) * u;
      }
    }
    return clone(samples.at(-1)[1]);
  };
}

export function studyState(time, duration = 18) {
  if (!Number.isFinite(time) || !Number.isFinite(duration) || duration <= 0) {
    throw new Error('Finite time and positive duration required');
  }
  const t = clamp(time, 0, duration);
  const phase = t / duration;
  return {
    time: t, phase,
    thread: ease((phase - .08) / .66),
    dawn: ease((phase - .35) / .6),
    breath: Math.sin(t * 1.8) * .008,
    headTurn: .14 * Math.sin(t * .45),
    blink: Math.max(0, 1 - Math.abs((t % 5.1) - 3.3) / .12),
  };
}
