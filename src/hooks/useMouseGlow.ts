import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export function useMouseGlow() {
  const reduced = usePrefersReducedMotion();
  const [point, setPoint] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    if (reduced) return;

    let frame = 0;
    let next = { x: 0, y: 0 };

    const onMove = (event: PointerEvent) => {
      next = { x: event.clientX, y: event.clientY };
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setPoint({ ...next, visible: true });
        frame = 0;
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return reduced ? { x: 0, y: 0, visible: false } : point;
}
