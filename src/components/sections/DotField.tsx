"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Interactive dot grid inspired by the AH Tech logo mark.
 * Dots swell and glow indigo around the pointer, with a slow ambient ripple.
 * Draws one static frame when the visitor prefers reduced motion.
 */
export function DotField({ trackRef, spacing = 30 }: { trackRef: RefObject<HTMLElement | null>; spacing?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = trackRef.current;
    if (!canvas || !track) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let dotColor = "rgba(255,255,255,0.14)";
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      dotColor = cs.getPropertyValue("--dot").trim() || dotColor;
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      const t = time / 1000;
      const offX = (w % spacing) / 2, offY = (h % spacing) / 2;
      for (let y = offY; y < h; y += spacing) {
        for (let x = offX; x < w; x += spacing) {
          const dx = x - pointer.x, dy = y - pointer.y;
          const near = pointer.active ? Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 190) : 0;
          const wave = reduce ? 0 : 0.5 + 0.5 * Math.sin(t * 0.9 - (x + y) * 0.008);
          const r = 1.15 + wave * 0.45 + near * near * 3.6;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          if (near > 0.04) {
            ctx.fillStyle = `rgba(79,70,229,${(0.25 + near * 0.75).toFixed(3)})`;
          } else {
            ctx.fillStyle = dotColor;
          }
          ctx.fill();
        }
      }
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      if (!pointer.active) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.active = true;
      if (reduce) draw(0);
    };
    const onLeave = () => {
      pointer.active = false;
      if (reduce) draw(0);
    };

    readColors();
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const mo = new MutationObserver(() => {
      readColors();
      if (reduce) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerleave", onLeave);
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerleave", onLeave);
    };
  }, [trackRef, spacing]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
