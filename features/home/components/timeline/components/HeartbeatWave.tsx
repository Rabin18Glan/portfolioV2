"use client";

import type { CSSProperties } from "react";
import {
  HEARTBEAT_TIP_STEM_HEIGHT,
  HEARTBEAT_VIEWBOX_HEIGHT,
  HEARTBEAT_VIEWBOX_WIDTH,
  type HeartbeatPulse,
} from "../utils/heartbeatWaveform";
import styles from "./HeartbeatTimeline.module.css";

interface HeartbeatWaveProps {
  pulse: HeartbeatPulse;
  active: boolean;
}

export default function HeartbeatWave({ pulse, active }: HeartbeatWaveProps) {
  const signalStyle = {
    "--sweep-duration": `${pulse.sweepDurationSec}s`,
    "--sweep-delay": `${pulse.sweepDelaySec}s`,
  } as CSSProperties;

  const tipPositionStyle: CSSProperties = {
    left: `${pulse.tipXPercent}%`,
    top: `${pulse.tipY}px`,
  };

  const stemPositionStyle: CSSProperties = {
    left: `${pulse.tipXPercent}%`,
    top: `${pulse.tipY - HEARTBEAT_TIP_STEM_HEIGHT}px`,
  };

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${HEARTBEAT_VIEWBOX_WIDTH} ${HEARTBEAT_VIEWBOX_HEIGHT}`}
        preserveAspectRatio="none"
        className={styles.svg}
      >
        <path d={pulse.path} vectorEffect="non-scaling-stroke" className={styles.wave} />
        <path
          d={pulse.path}
          pathLength="100"
          vectorEffect="non-scaling-stroke"
          className={styles.signal}
          style={signalStyle}
        />
      </svg>
      <span aria-hidden="true" className={styles.tipStem} style={stemPositionStyle} />
      <span
        aria-hidden="true"
        data-active={active}
        className={styles.tipDot}
        style={tipPositionStyle}
      />
    </>
  );
}
