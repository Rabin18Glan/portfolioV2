"use client";

import { useTimelineTrack } from "../hooks/useTimelineTrack";
import HeartbeatEvent from "./HeartbeatEvent";
import HeartbeatNavButton from "./HeartbeatNavButton";
import type { TimelineItemData } from "./TimelineMapping";
import styles from "./HeartbeatTimeline.module.css";

interface HeartbeatTimelineProps {
  timelineItems: TimelineItemData[];
}

export default function HeartbeatTimeline({ timelineItems }: HeartbeatTimelineProps) {
  const { track, move, isDragging, canMovePrevious, canMoveNext, dragHandlers } =
    useTimelineTrack(timelineItems.length);
  if (!timelineItems.length) return null;

  const showControls = timelineItems.length > 1;

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl px-4">
      <div className={styles.viewport}>
        {showControls && (
          <HeartbeatNavButton
            direction="previous"
            disabled={!canMovePrevious}
            onClick={() => move(-1)}
          />
        )}
        <ol
          ref={track}
          tabIndex={0}
          aria-label="Timeline events"
          data-dragging={isDragging}
          className={styles.track}
          {...dragHandlers}
        >
          {timelineItems.map((event, index) => (
            <HeartbeatEvent key={event.id ?? index} event={event} index={index} />
          ))}
        </ol>
        {showControls && (
          <HeartbeatNavButton
            direction="next"
            disabled={!canMoveNext}
            onClick={() => move(1)}
          />
        )}
      </div>
    </div>
  );
}
