"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let targetX = window.innerWidth * 0.6;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let angleDeg = -35;
    let clickBoost = 0;
    let frameId = 0;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const dist = Math.hypot(dx, dy);

      // Smoothly trail behind the cursor
      currentX += dx * 0.12;
      currentY += dy * 0.12;

      if (dist > 1.5) {
        angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
      }

      // Decay click burst smoothly
      clickBoost *= 0.88;
      if (clickBoost < 0.005) clickBoost = 0;

      // Offset slightly behind the movement direction so it follows under/behind the cursor
      const rad = (angleDeg * Math.PI) / 180;
      const trailOffset = Math.min(28, dist * 0.25) + 14;
      const renderX = currentX - Math.cos(rad) * trailOffset;
      const renderY = currentY - Math.sin(rad) * trailOffset + 10;

      // Stretch into a sleek arrow/comet tail when moving, and flex on click
      const speedStretch = Math.min(0.65, dist / 140);
      const scaleX = 1 + speedStretch + clickBoost * 0.45;
      const scaleY = 1 - speedStretch * 0.22 + clickBoost * 0.35;

      el.style.transform = `translate3d(${renderX}px, ${renderY}px, 0) translate(-50%, -50%) rotate(${angleDeg}deg) scale(${scaleX}, ${scaleY})`;
      el.style.opacity = `${Math.min(1, 0.72 + clickBoost * 0.28)}`;

      if (dist > 0.25 || clickBoost > 0.005) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        frameId = 0;
      }
    };

    const startLoop = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      startLoop();
    };

    const handlePointerDown = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      clickBoost = 1;
      startLoop();
    };

    startLoop();
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden dark:mix-blend-screen"
    >
      <div
        ref={glowRef}
        className="cursor-glow-arrow absolute left-0 top-0 h-32 w-56 opacity-75 will-change-transform"
      />
    </div>
  );
}
