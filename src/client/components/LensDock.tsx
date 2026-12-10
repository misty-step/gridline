import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { ActivityWindow } from "@shared/types";
import { LENS_OPTIONS, RADAR_WINDOW_OPTIONS } from "../lib/constants";
import type { AnalyticalLens } from "../lib/types";

interface LensDockProps {
  lens: AnalyticalLens;
  onLensChange: (lens: AnalyticalLens) => void;
  radarWindow: ActivityWindow;
  onRadarWindowChange: (window: ActivityWindow) => void;
  dockShifted?: boolean;
}

export function LensDock({
  lens,
  onLensChange,
  radarWindow,
  onRadarWindowChange,
  dockShifted = false,
}: LensDockProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumbStyle, setThumbStyle] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });

  const measureThumb = useCallback(() => {
    const activeBtn = btnRefs.current[lens];
    const track = trackRef.current;
    if (!activeBtn || !track) return;
    setThumbStyle({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [lens]);

  useLayoutEffect(() => {
    measureThumb();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measureThumb);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measureThumb]);

  return (
    <div
      className={`lens-dock-wrap${dockShifted ? " lens-dock-wrap--shifted" : ""}`}
    >
      <div
        ref={trackRef}
        className="lens-dock glass-capsule"
        role="group"
        aria-label="Analytical Lens"
      >
        {thumbStyle.ready && (
          <span
            className="lens-dock-thumb"
            aria-hidden="true"
            style={{
              width: `${thumbStyle.width}px`,
              transform: `translate3d(${thumbStyle.left}px, 0, 0)`,
            }}
          />
        )}
        {LENS_OPTIONS.map((opt) => {
          const active = lens === opt.id;
          return (
            <button
              key={opt.id}
              ref={(el) => {
                btnRefs.current[opt.id] = el;
              }}
              type="button"
              className={`lens-dock-btn${active ? " lens-dock-btn--active" : ""}`}
              onClick={() => onLensChange(opt.id)}
              aria-pressed={active}
              title={opt.label}
            >
              <span className="lens-label-full">{opt.label}</span>
              <span className="lens-label-mobile">{opt.mobileLabel}</span>
            </button>
          );
        })}
      </div>

      {lens === "activity" && (
        <div
          className="lens-window-pill glass-capsule"
          role="group"
          aria-label="Activity Radar Window"
        >
          <span className="lens-window-tag">In</span>
          {RADAR_WINDOW_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`lens-window-btn mono${
                radarWindow === opt.id ? " lens-window-btn--active" : ""
              }`}
              aria-pressed={radarWindow === opt.id}
              onClick={() => onRadarWindowChange(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
