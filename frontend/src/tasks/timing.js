// The timing task (exercise, sleep, putting the phone down): a marker slides along a bar.
// Press when it is in the green middle. Each round it moves faster.

export const ROUNDS = 3;
export const SPEEDS = [0.6, 0.85, 1.1]; // trips across the bar and back, per second

const GREEN = 0.08; // half the width of the green zone
const YELLOW = 0.2; // half the width of green plus yellow

/** Where the marker is after some seconds: from 0 (left) to 1 (right) and back. */
export function markerAt(seconds, speed) {
  const trip = (seconds * speed) % 1;
  return trip < 0.5 ? trip * 2 : 2 - trip * 2;
}

/** 1 in the green middle, 0.5 in the yellow edges around it, 0 anywhere else. */
export function zoneScore(position) {
  const distance = Math.abs(position - 0.5);
  if (distance <= GREEN) return 1;
  if (distance <= YELLOW) return 0.5;
  return 0;
}

export const ZONES = { green: GREEN, yellow: YELLOW };
