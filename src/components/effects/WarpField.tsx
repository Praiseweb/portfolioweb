"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Global dot-grid backdrop that warps around the cursor — grid points are
 * repelled and lit toward cyan within an influence radius, creating a bent
 * "space" bubble that trails the pointer. Fixed behind all content. Renders a
 * static grid under reduced-motion / touch, and idles (stops rAF) when the
 * cursor settles to keep the CPU quiet.
 */
export function WarpField() {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const GAP = 42;
    const RADIUS = 135;
    const PUSH = 26;
    const lerp = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    const mouse = { x: -9999, y: -9999 };
    const cur = { x: -9999, y: -9999 };
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
    };

    const draw = () => {
      cur.x += (mouse.x - cur.x) * 0.12;
      cur.y += (mouse.y - cur.y) * 0.12;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < cols; i += 1) {
        for (let j = 0; j < rows; j += 1) {
          const bx = i * GAP;
          const by = j * GAP;
          const dx = bx - cur.x;
          const dy = by - cur.y;
          const dist = Math.hypot(dx, dy);
          let x = bx;
          let y = by;
          let glow = 0;
          if (dist < RADIUS && dist > 0.01) {
            const f = 1 - dist / RADIUS;
            const push = f * f * PUSH;
            x = bx + (dx / dist) * push;
            y = by + (dy / dist) * push;
            glow = f;
          }
          const size = 1 + glow * 1.3;
          ctx.beginPath();
          ctx.fillStyle =
            glow > 0
              ? `rgba(${lerp(28, 79, glow)},${lerp(46, 216, glow)},${lerp(
                  58,
                  232,
                  glow
                )},${0.18 + glow * 0.6})`
              : "rgba(28,46,58,0.16)";
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let raf = 0;
    let running = false;
    let idle = 0;

    const loop = () => {
      const moved = Math.hypot(mouse.x - cur.x, mouse.y - cur.y);
      draw();
      idle = moved < 0.3 ? idle + 1 : 0;
      if (idle > 24) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running) return;
      running = true;
      idle = 0;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      start();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      start();
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduced || coarse) {
      draw();
    } else {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      start();
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
