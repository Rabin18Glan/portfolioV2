"use client";

import styles from "./HeartbeatTimeline.module.css";

interface HeartbeatNavButtonProps {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
}

export default function HeartbeatNavButton({
  direction,
  disabled,
  onClick,
}: HeartbeatNavButtonProps) {
  let label = "Scroll to later events";
  let symbol = "→";
  let sideClass = styles.controlRight;

  if (direction === "previous") {
    label = "Scroll to earlier events";
    symbol = "←";
    sideClass = styles.controlLeft;
  }

  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`${styles.control} ${sideClass} bg-white/95 text-primary-600 shadow-sm dark:bg-dark-card/95 dark:text-primary-400`}
    >
      {symbol}
    </button>
  );
}
