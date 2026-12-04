export const HEARTBEAT_VIEWBOX_WIDTH = 340;
export const HEARTBEAT_VIEWBOX_HEIGHT = 480;
export const HEARTBEAT_BASELINE_Y = 404;
export const HEARTBEAT_TIP_STEM_HEIGHT = 10;

export interface HeartbeatPulse {
  path: string;
  tipX: number;
  tipY: number;
  tipXPercent: number;
  sweepDurationSec: number;
  sweepDelaySec: number;
}

interface PulseArchetype {
  tipX: number;
  tipY: number;
  pWidth: number;
  pHeight: number;
  prGap: number;
  qLead: number;
  qWidth: number;
  qDepth: number;
  sWidth: number;
  sDepth: number;
  sReturnWidth: number;
  stGap: number;
  tWidth: number;
  tHeight: number;
}

/**
 * Natural ECG pulse profiles with wider, fuller QRS bumps and distinct
 * beat-to-beat height, timing, slope, trough depth, and P/T wave shapes.
 */
const PULSE_ARCHETYPES: readonly PulseArchetype[] = [
  {
    tipX: 158,
    tipY: 148,
    pWidth: 34,
    pHeight: 15,
    prGap: 10,
    qLead: 12,
    qWidth: 34,
    qDepth: 14,
    sWidth: 38,
    sDepth: 56,
    sReturnWidth: 26,
    stGap: 10,
    tWidth: 46,
    tHeight: 32,
  },
  {
    tipX: 186,
    tipY: 238,
    pWidth: 40,
    pHeight: 24,
    prGap: 12,
    qLead: 14,
    qWidth: 46,
    qDepth: 10,
    sWidth: 50,
    sDepth: 24,
    sReturnWidth: 30,
    stGap: 10,
    tWidth: 42,
    tHeight: 20,
  },
  {
    tipX: 168,
    tipY: 170,
    pWidth: 34,
    pHeight: 18,
    prGap: 10,
    qLead: 14,
    qWidth: 40,
    qDepth: 22,
    sWidth: 42,
    sDepth: 44,
    sReturnWidth: 28,
    stGap: 12,
    tWidth: 48,
    tHeight: 28,
  },
  {
    tipX: 150,
    tipY: 214,
    pWidth: 30,
    pHeight: 12,
    prGap: 8,
    qLead: 12,
    qWidth: 32,
    qDepth: 16,
    sWidth: 46,
    sDepth: 52,
    sReturnWidth: 24,
    stGap: 12,
    tWidth: 44,
    tHeight: 36,
  },
  {
    tipX: 180,
    tipY: 144,
    pWidth: 36,
    pHeight: 20,
    prGap: 10,
    qLead: 14,
    qWidth: 42,
    qDepth: 18,
    sWidth: 48,
    sDepth: 60,
    sReturnWidth: 28,
    stGap: 10,
    tWidth: 40,
    tHeight: 18,
  },
  {
    tipX: 162,
    tipY: 248,
    pWidth: 38,
    pHeight: 22,
    prGap: 10,
    qLead: 14,
    qWidth: 50,
    qDepth: 9,
    sWidth: 36,
    sDepth: 28,
    sReturnWidth: 28,
    stGap: 12,
    tWidth: 50,
    tHeight: 28,
  },
  {
    tipX: 188,
    tipY: 186,
    pWidth: 36,
    pHeight: 22,
    prGap: 10,
    qLead: 12,
    qWidth: 44,
    qDepth: 12,
    sWidth: 40,
    sDepth: 38,
    sReturnWidth: 28,
    stGap: 10,
    tWidth: 42,
    tHeight: 38,
  },
];

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Deterministic signed noise in [-1, 1] so SSR and client render identical pulses. */
function signedNoise(seed: number, channel: number): number {
  const raw = Math.sin((seed + 1) * 12.9898 + (channel + 1) * 78.233) * 43758.5453;
  const fraction = raw - Math.floor(raw);
  return fraction * 2 - 1;
}

/**
 * Generates a tall, broad-peaked, naturally varied ECG (P-Q-R-S-T) pulse that connects
 * seamlessly at (0, HEARTBEAT_BASELINE_Y) and (HEARTBEAT_VIEWBOX_WIDTH, HEARTBEAT_BASELINE_Y).
 */
export function buildHeartbeatPulse(index: number, itemId?: number): HeartbeatPulse {
  const archetype = PULSE_ARCHETYPES[index % PULSE_ARCHETYPES.length];
  const cycle = Math.floor(index / PULSE_ARCHETYPES.length);
  const seed = itemId !== undefined ? itemId * 11 + index * 3 : index * 17 + 5;
  const baseline = HEARTBEAT_BASELINE_Y;
  const jitterScale = cycle === 0 ? 0.5 : 1;

  const tipX = round1(clamp(archetype.tipX + signedNoise(seed, 1) * 8 * jitterScale, 146, 194));
  const tipY = round1(clamp(archetype.tipY + signedNoise(seed, 2) * 12 * jitterScale, 142, 256));

  const qWidth = round1(clamp(archetype.qWidth + signedNoise(seed, 3) * 5 * jitterScale, 30, 54));
  const qDepth = round1(clamp(archetype.qDepth + signedNoise(seed, 4) * 4 * jitterScale, 7, 26));
  const qLead = round1(clamp(archetype.qLead + signedNoise(seed, 5) * 3 * jitterScale, 10, 18));

  const sWidth = round1(clamp(archetype.sWidth + signedNoise(seed, 6) * 5 * jitterScale, 32, 56));
  const sDepth = round1(clamp(archetype.sDepth + signedNoise(seed, 7) * 7 * jitterScale, 20, 64));
  const sReturnWidth = round1(
    clamp(archetype.sReturnWidth + signedNoise(seed, 8) * 4 * jitterScale, 20, 36)
  );

  // Compute QRS coordinates
  const qX = round1(tipX - qWidth);
  const qY = round1(baseline + qDepth);
  const qStart = round1(qX - qLead);

  const sX = round1(tipX + sWidth);
  const sY = round1(baseline + sDepth);
  const sEnd = round1(sX + sReturnWidth);

  // Fit P-wave cleanly into available left margin [10, qStart - 6]
  const prGap = round1(clamp(archetype.prGap + signedNoise(seed, 9) * 3 * jitterScale, 6, 16));
  const pEnd = round1(Math.max(36, qStart - prGap));
  const desiredPWidth = round1(
    clamp(archetype.pWidth + signedNoise(seed, 10) * 5 * jitterScale, 24, 44)
  );
  const pStart = round1(Math.max(10, pEnd - desiredPWidth));
  const pMid = round1((pStart + pEnd) / 2);
  const pHeight = round1(clamp(archetype.pHeight + signedNoise(seed, 11) * 4 * jitterScale, 9, 28));
  const pControlY = round1(baseline - pHeight * 2);

  // Fit T-wave cleanly into available right margin [sEnd + 6, VIEWBOX_WIDTH - 10]
  const stGap = round1(clamp(archetype.stGap + signedNoise(seed, 12) * 3 * jitterScale, 6, 16));
  const tStart = round1(Math.min(HEARTBEAT_VIEWBOX_WIDTH - 36, sEnd + stGap));
  const desiredTWidth = round1(
    clamp(archetype.tWidth + signedNoise(seed, 13) * 6 * jitterScale, 28, 56)
  );
  const tEnd = round1(Math.min(HEARTBEAT_VIEWBOX_WIDTH - 10, tStart + desiredTWidth));
  const tMid = round1((tStart + tEnd) / 2);
  const tHeight = round1(
    clamp(archetype.tHeight + signedNoise(seed, 14) * 5 * jitterScale, 14, 42)
  );
  const tControlY = round1(baseline - tHeight * 2);

  const path = [
    `M0 ${baseline}`,
    `H${pStart}`,
    `Q${pMid} ${pControlY} ${pEnd} ${baseline}`,
    `H${qStart}`,
    `L${qX} ${qY}`,
    `L${tipX} ${tipY}`,
    `L${sX} ${sY}`,
    `L${sEnd} ${baseline}`,
    `H${tStart}`,
    `Q${tMid} ${tControlY} ${tEnd} ${baseline}`,
    `H${HEARTBEAT_VIEWBOX_WIDTH}`,
  ].join(" ");

  const tipXPercent = round1((tipX / HEARTBEAT_VIEWBOX_WIDTH) * 100);
  const sweepDurationSec = round1(2.7 + (signedNoise(seed, 15) + 1) * 0.5);
  const sweepDelaySec = round1((index % 5) * 0.14);

  return {
    path,
    tipX,
    tipY,
    tipXPercent,
    sweepDurationSec,
    sweepDelaySec,
  };
}
