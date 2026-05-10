import { useRef, useState, useCallback, useEffect } from "react";

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  beforeBg?: string;
  afterBg?: string;
  aspectRatio?: string;
}

export default function BeforeAfterSlider({
  beforeLabel = "Antes",
  afterLabel = "Después",
  beforeBg = "hsl(30 10% 8%)",
  afterBg = "hsl(39 20% 11%)",
  aspectRatio = "4/3",
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50); // percentage 0–100
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(Math.max(raw, 2), 98));
  }, []);

  // Mouse
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    dragging.current = true;
    updatePos(e.clientX);
  };
  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!dragging.current) return;
    updatePos(e.clientX);
  }, [updatePos]);
  const onMouseUp = useCallback(() => { dragging.current = false; }, []);

  // Touch
  const onTouchStart = (e: React.TouchEvent) => {
    dragging.current = true;
    updatePos(e.touches[0].clientX);
  };
  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!dragging.current) return;
    e.preventDefault();
    updatePos(e.touches[0].clientX);
  }, [updatePos]);
  const onTouchEnd = useCallback(() => { dragging.current = false; }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [onMouseMove, onMouseUp, onTouchMove, onTouchEnd]);

  // Also allow clicking anywhere on the container to jump the handle
  const onContainerClick = (e: React.MouseEvent) => {
    if (dragging.current) return;
    updatePos(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none overflow-hidden cursor-col-resize"
      style={{ aspectRatio }}
      onClick={onContainerClick}
    >
      {/* BEFORE — full width, clipped on the right */}
      <div
        className="absolute inset-0 flex items-end justify-start p-4"
        style={{ background: beforeBg }}
      >
        {/* Placeholder cross-hatch pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hatch-b" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="20" stroke="hsl(39 46% 61%)" strokeWidth="0.8"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hatch-b)"/>
        </svg>
        <span
          className="relative font-sans text-[9px] tracking-[0.28em] uppercase text-foreground/25 px-2.5 py-1 border border-foreground/10"
          style={{ pointerEvents: "none" }}
        >
          {beforeLabel}
        </span>
      </div>

      {/* AFTER — clipped on the left using clipPath */}
      <div
        className="absolute inset-0 flex items-end justify-end p-4"
        style={{
          background: afterBg,
          clipPath: `inset(0 0 0 ${pos}%)`,
        }}
      >
        {/* Placeholder dot grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots-a" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="hsl(39 46% 61%)"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots-a)"/>
        </svg>
        <span
          className="relative font-sans text-[9px] tracking-[0.28em] uppercase text-primary/60 px-2.5 py-1 border border-primary/20"
          style={{ pointerEvents: "none" }}
        >
          {afterLabel}
        </span>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-primary/70 pointer-events-none"
        style={{ left: `${pos}%` }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 flex items-center justify-center"
        style={{ left: `${pos}%` }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        {/* Glow */}
        <div
          className="absolute w-10 h-10 rounded-full"
          style={{ background: "hsl(39 46% 61% / 0.12)", filter: "blur(6px)" }}
        />
        {/* Circle */}
        <div
          className="relative w-9 h-9 rounded-full border border-primary/80 flex items-center justify-center gap-1 cursor-col-resize"
          style={{ background: "hsl(30 15% 6% / 0.95)", backdropFilter: "blur(4px)" }}
        >
          {/* Chevrons */}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
            <path d="M5 4L2 7L5 10" stroke="hsl(39 46% 61%)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 4L12 7L9 10" stroke="hsl(39 46% 61%)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Hint text — visible only on first render, fades out */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{ opacity: 0.38 }}
      >
        <p className="font-sans text-[8px] tracking-[0.3em] uppercase text-primary whitespace-nowrap">
          Arrastrar
        </p>
      </div>
    </div>
  );
}
