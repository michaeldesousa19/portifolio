import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const INTERACTIVE = "a, button, input, textarea, select, label, summary, [role='button']";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setEnabled(fine.matches && !reduced);
    sync();
    fine.addEventListener("change", sync);
    return () => fine.removeEventListener("change", sync);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const point = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const follow = { x: point.x, y: point.y };
    let hovering = false;
    let pressed = false;
    let visible = false;
    let frame = 0;

    const syncState = () => {
      cursorRef.current?.classList.toggle("is-hover", hovering);
      cursorRef.current?.classList.toggle("is-pressed", pressed);
      followerRef.current?.classList.toggle("is-hover", hovering);
      followerRef.current?.classList.toggle("is-pressed", pressed);
    };

    const draw = () => {
      follow.x += (point.x - follow.x) * 0.18;
      follow.y += (point.y - follow.y) * 0.18;

      if (followerRef.current && visible) {
        followerRef.current.style.opacity = "1";
        followerRef.current.style.transform = `translate3d(${follow.x}px, ${follow.y}px, 0)`;
      }

      frame = window.requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      point.x = event.clientX;
      point.y = event.clientY;
      visible = true;

      if (cursorRef.current) {
        cursorRef.current.style.opacity = "1";
        cursorRef.current.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
      }
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target;
      hovering = target instanceof Element && Boolean(target.closest(INTERACTIVE));
      syncState();
    };

    const onDown = () => {
      pressed = true;
      syncState();
    };

    const onUp = () => {
      pressed = false;
      syncState();
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
      if (followerRef.current) followerRef.current.style.opacity = "0";
      syncState();
    };

    frame = window.requestAnimationFrame(draw);
    document.addEventListener("pointermove", onMove, { capture: true, passive: true });
    document.addEventListener("pointerover", onOver, { capture: true, passive: true });
    document.addEventListener("pointerdown", onDown, { capture: true });
    document.addEventListener("pointerup", onUp, { capture: true });
    document.addEventListener("pointercancel", onUp, { capture: true });
    document.addEventListener("mousedown", onDown, { capture: true });
    document.addEventListener("mouseup", onUp, { capture: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove, true);
      document.removeEventListener("pointerover", onOver, true);
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("pointerup", onUp, true);
      document.removeEventListener("pointercancel", onUp, true);
      document.removeEventListener("mousedown", onDown, true);
      document.removeEventListener("mouseup", onUp, true);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden>
      <div ref={followerRef} className="custom-cursor-follower">
        <span className="custom-cursor-follower__ring" />
      </div>
      <div ref={cursorRef} className="custom-cursor">
        <span className="custom-cursor__dot" />
      </div>
    </div>
  );
}
