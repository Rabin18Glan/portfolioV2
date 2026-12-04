"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import Icon from "@/components/Icon";
import { HEARTBEAT_TIP_STEM_HEIGHT } from "../utils/heartbeatWaveform";
import type { TimelineItemData } from "./TimelineMapping";
import styles from "./HeartbeatTimeline.module.css";

interface HeartbeatEventCardProps {
  event: TimelineItemData;
  tipY: number;
  descriptionId: string;
  showDescription: boolean;
  onToggle: () => void;
  onPointerEnter: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

export default function HeartbeatEventCard({
  event,
  tipY,
  descriptionId,
  showDescription,
  onToggle,
  onPointerEnter,
  onPointerLeave,
  onKeyDown,
}: HeartbeatEventCardProps) {
  const hasDescription = Boolean(event.taskDone?.trim());
  const isExpanded = hasDescription && showDescription;

  return (
    <div className={styles.cardAnchor} style={{ top: `${tipY - HEARTBEAT_TIP_STEM_HEIGHT}px` }}>
      <article
        data-expanded={isExpanded}
        className={`${styles.card} border border-gray-200 bg-white shadow-sm dark:border-dark-border dark:bg-dark-card`}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onKeyDown={onKeyDown}
      >
        <h3>
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={descriptionId}
            onClick={onToggle}
            className="flex w-full cursor-pointer items-start gap-3 rounded-2xl p-3.5 text-left"
          >
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-lg bg-gray-100 dark:bg-dark-bg"
            >
              <Icon
                name={event.iconName ?? "devicon-nextjs-plain"}
                className={event.iconClass ?? ""}
              />
            </span>
            <span className="min-w-0 grow">
              <span className="block text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                {event.date}
              </span>
              <span className="mt-1 block text-sm font-bold leading-snug text-gray-900 sm:text-base dark:text-white">
                {event.title}
              </span>
            </span>
            {hasDescription && (
              <span
                aria-hidden="true"
                className={`${styles.chevron} shrink-0 text-primary-600 dark:text-primary-400`}
              >
                ⌄
              </span>
            )}
          </button>
        </h3>
        {hasDescription && (
          <div
            id={descriptionId}
            hidden={!isExpanded}
            className={`${styles.descriptionPanel} border-x border-b border-gray-200 bg-white dark:border-dark-border dark:bg-dark-card`}
          >
            <p className="whitespace-pre-line px-3.5 pb-3.5 pt-0.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {event.taskDone}
            </p>
          </div>
        )}
      </article>
    </div>
  );
}
