// Deterministic seedable PRNG (Mulberry32) with serializable state
// Guarantees reproducible automated 350/350 walkthrough tests and faithful Save/Load.

export class SeededRNG {
  constructor(seed = Date.now()) {
    this.state = (seed >>> 0) || 0x19770350;
  }

  /** Returns float in [0, 1) */
  random() {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /** Choose a random element from a non-empty array */
  choice(arr) {
    if (!arr.length) return undefined;
    return arr[Math.floor(this.random() * arr.length)];
  }

  getState() {
    return this.state >>> 0;
  }

  setState(state) {
    this.state = (state >>> 0) || 0x19770350;
  }
}
