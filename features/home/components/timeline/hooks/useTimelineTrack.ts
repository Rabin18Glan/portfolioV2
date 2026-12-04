"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";

const DRAG_THRESHOLD_PX = 6;
const SCROLL_EDGE_EPSILON = 2;

interface DragSession {
  pointerId: number;
  startX: number;
  startScrollLeft: number;
  moved: boolean;
}

export function useTimelineTrack(itemCount: number) {
  const track = useRef<HTMLOListElement>(null);
  const dragSession = useRef<DragSession | null>(null);
  const suppressNextClick = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  // Start enabled for SSR/hydration parity; useLayoutEffect syncs real DOM scroll bounds before paint.
  const [canMovePrevious, setCanMovePrevious] = useState(true);
  const [canMoveNext, setCanMoveNext] = useState(true);

  const syncScrollBounds = useCallback(() => {
    const element = track.current;
    if (!element) return;

    const maxScrollLeft = Math.max(0, element.scrollWidth - element.clientWidth);
    setCanMovePrevious(element.scrollLeft > SCROLL_EDGE_EPSILON);
    setCanMoveNext(element.scrollLeft < maxScrollLeft - SCROLL_EDGE_EPSILON);
  }, []);

  useLayoutEffect(() => {
    const element = track.current;
    if (!element) return;

    element.scrollTo({ left: element.scrollWidth, behavior: "instant" });
    syncScrollBounds();
  }, [itemCount, syncScrollBounds]);

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    element.addEventListener("scroll", syncScrollBounds, { passive: true });
    const resizeObserver = new ResizeObserver(syncScrollBounds);
    resizeObserver.observe(element);

    return () => {
      element.removeEventListener("scroll", syncScrollBounds);
      resizeObserver.disconnect();
    };
  }, [syncScrollBounds]);

  function move(direction: number) {
    const element = track.current;
    const item = element?.firstElementChild;
    if (element && item) {
      element.scrollBy({ left: direction * item.getBoundingClientRect().width });
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLOListElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const element = track.current;
    if (!element) return;

    dragSession.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: element.scrollLeft,
      moved: false,
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLOListElement>) {
    const session = dragSession.current;
    const element = track.current;
    if (!session || !element || session.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - session.startX;

    if (!session.moved && Math.abs(deltaX) >= DRAG_THRESHOLD_PX) {
      session.moved = true;
      setIsDragging(true);
      window.getSelection()?.removeAllRanges();
      if (!element.hasPointerCapture(event.pointerId)) {
        element.setPointerCapture(event.pointerId);
      }
    }

    if (session.moved) {
      element.scrollLeft = session.startScrollLeft - deltaX;
      syncScrollBounds();
    }
  }

  function endDrag(event: PointerEvent<HTMLOListElement>) {
    const session = dragSession.current;
    const element = track.current;
    if (!session || session.pointerId !== event.pointerId) return;

    if (session.moved) {
      suppressNextClick.current = true;
      setIsDragging(false);
      if (element && element.hasPointerCapture(event.pointerId)) {
        element.releasePointerCapture(event.pointerId);
      }
      syncScrollBounds();
    }

    dragSession.current = null;
  }

  function handleClickCapture(event: MouseEvent<HTMLOListElement>) {
    if (!suppressNextClick.current) return;
    suppressNextClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  return {
    track,
    move,
    isDragging,
    canMovePrevious,
    canMoveNext,
    dragHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture: handleClickCapture,
    },
  };
}
