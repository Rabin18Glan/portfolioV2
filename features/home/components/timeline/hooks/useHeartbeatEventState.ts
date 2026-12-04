"use client";

import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";

export function useHeartbeatEventState() {
  const descriptionId = useId();
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const showDescription = expanded || hovered;

  function toggleExpanded() {
    setExpanded((prev) => !prev);
  }

  function handlePointerEnter(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse") {
      setHovered(true);
    }
  }

  function handlePointerLeave() {
    setHovered(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      setExpanded(false);
      setHovered(false);
    }
  }

  return {
    descriptionId,
    showDescription,
    toggleExpanded,
    handlePointerEnter,
    handlePointerLeave,
    handleKeyDown,
  };
}
