import { useEffect, useRef } from "react";
import { useMouseGlow } from "../hooks/useMouseGlow";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const blobs = [
  "top-0 -left-8 h-72 w-72 bg-blue-700 md:h-96 md:w-96",
  "top-10 -right-8 hidden h-96 w-96 bg-sky-500 sm:block",
  "-bottom-16 left-[-20%] h-80 w-80 bg-blue-600 md:left-16",
  "-bottom-10 right-16 hidden h-80 w-80 bg-sky-800 sm:block",
];

export function Background() {
  const reduced = usePrefersReducedMotion();
  const glow = useMouseGlow();
  const refs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (reduced) return;

    const onScroll = () => {
      const y = window.scrollY;
      refs.current.forEach((blob, index) => {
        if (!blob) return;
        const x = Math.sin(y / 140 + index * 0.6) * 80;
        const lift = Math.cos(y / 160 + index * 0.4) * 24;
        blob.style.transform = `translate3d(${x}px, ${lift}px, 0)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#030712]" />

      {blobs.map((className, index) => (
        <div
          key={className}
          ref={(node) => {
            refs.current[index] = node;
          }}
          className={`absolute rounded-full opacity-8 blur-[128px] mix-blend-screen transition-transform duration-700 ease-out md:opacity-5 ${className}`}
        />
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:24px_24px] opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#030712_92%)]" />

      {Array.from({ length: 28 }).map((_, index) => (
        <span
          key={index}
          className="absolute h-0.5 w-0.5 rounded-full bg-white/40"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 53) % 100}%`,
            opacity: 0.15 + (index % 5) * 0.05,
          }}
        />
      ))}

      {glow.visible ? (
        <div
          className="absolute h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-3xl mix-blend-screen"
          style={{
            left: glow.x,
            top: glow.y,
            background:
              "radial-gradient(circle, rgba(37,99,235,0.08) 0%, rgba(29,78,216,0.03) 36%, transparent 70%)",
            transition: "left 280ms ease-out, top 280ms ease-out",
          }}
        />
      ) : null}
    </div>
  );
}
