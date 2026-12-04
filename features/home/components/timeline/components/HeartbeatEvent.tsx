"use client";

import { useMemo } from "react";
import { useHeartbeatEventState } from "../hooks/useHeartbeatEventState";
import { buildHeartbeatPulse } from "../utils/heartbeatWaveform";
import HeartbeatEventCard from "./HeartbeatEventCard";
import HeartbeatWave from "./HeartbeatWave";
import type { TimelineItemData } from "./TimelineMapping";
import styles from "./HeartbeatTimeline.module.css";

interface HeartbeatEventProps {
  event: TimelineItemData;
  index: number;
}

export default function HeartbeatEvent({ event, index }: HeartbeatEventProps) {
  const {
    descriptionId,
    showDescription,
    toggleExpanded,
    handlePointerEnter,
    handlePointerLeave,
    handleKeyDown,
  } = useHeartbeatEventState();

  const pulse = useMemo(
    () => buildHeartbeatPulse(index, event.id),
    [index, event.id]
  );

  return (
    <li className={styles.event} data-expanded={showDescription}>
      <div className={`${styles.stage} ${styles.graph} text-primary-600 dark:text-primary-400`}>
        <HeartbeatWave pulse={pulse} active={showDescription} />
        <HeartbeatEventCard
          event={event}
          tipY={pulse.tipY}
          descriptionId={descriptionId}
          showDescription={showDescription}
          onToggle={toggleExpanded}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
        />
      </div>
    </li>
  );
}
