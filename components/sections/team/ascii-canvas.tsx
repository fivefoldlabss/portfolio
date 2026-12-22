"use client";

import { useEffect, useRef } from "react";

const RAMP = ".:-=+*#%@";

interface Dot {
  level: number;
  x: number;
  y: number;
  ox: number;
  oy: number;
  size: number;
}

function prepareArt(art: string) {
  const raw = art
    .replace(/^\n/, "")
    .split("\n")
    .map((line) => line.replace(/\s+$/, ""));

  // Ignore stray single dots when finding the content bounds.
  const dense = raw.filter((line) => (line.match(/\S/g)?.length ?? 0) >= 5);
  const bounds = dense.length ? dense : raw.filter((line) => line.trim());
  if (!bounds.length) return [];

  const left = Math.min(
    ...bounds.map((line) => line.length - line.trimStart().length)
  );
  const right = Math.max(...bounds.map((line) => line.trimEnd().length));
  const first = raw.findIndex((line) => line.trim() !== "");
  const last =
    raw.length -
    1 -
    [...raw].reverse().findIndex((line) => line.trim() !== "");

  return raw.slice(first, last + 1).map((line) => line.slice(left, right));
}

interface AsciiCanvasProps {
  art: string;
  colors: string[];
}

export default function AsciiCanvas({ art, colors }: AsciiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx) return;

    const lines = prepareArt(art);
    if (!lines.length) return;

    const rows = lines.length;
    const cols = Math.max(...lines.map((line) => line.length));
    const artAspect = (cols * 0.6) / rows;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dots: Dot[] = [];
    let levels: Dot[][] = [];
    let fontSize = 6;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;

    const draw = () => {
      const snap = (value: number) => Math.round(value * dpr) / dpr;
      ctx.clearRect(0, 0, width, height);
      levels.forEach((group, level) => {
        if (!group.length) return;
        ctx.fillStyle = colors[level] ?? colors[colors.length - 1];
        for (const dot of group) {
          const size = dot.size;
          ctx.fillRect(
            snap(dot.x + dot.ox - size / 2),
            snap(dot.y + dot.oy - size / 2),
            size,
            size
          );
        }
      });
    };

    const tick = () => {
      let active = false;
      const radius = Math.max(48, fontSize * 16);
      const force = Math.max(8, fontSize * 3);

      for (const dot of dots) {
        let tx = 0;
        let ty = 0;

        if (pointer) {
          const dx = dot.x + dot.ox - pointer.x;
          const dy = dot.y + dot.oy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.001) {
            const falloff = 1 - dist / radius;
            const push = force * falloff * falloff;
            tx = (dx / dist) * push;
            ty = (dy / dist) * push;
          }
        }

        dot.ox += (tx - dot.ox) * 0.18;
        dot.oy += (ty - dot.oy) * 0.18;

        if (
          Math.abs(dot.ox) > 0.02 ||
          Math.abs(dot.oy) > 0.02 ||
          tx !== 0 ||
          ty !== 0
        ) {
          active = true;
        }
      }

      draw();
      raf = active ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const build = () => {
      const wrapWidth = wrap.clientWidth;
      if (!wrapWidth) return;

      const drawWidth = wrapWidth;
      const drawHeight = drawWidth / artAspect;
      if (drawWidth === width && drawHeight === height && dots.length) return;

      width = drawWidth;
      height = drawHeight;

      dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 3));
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fontSize = Math.floor((width * dpr) / (cols * 0.6)) / dpr;
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      const charWidth = Math.round(ctx.measureText("M").width * dpr) / dpr;
      const lineHeight = Math.round(fontSize * dpr) / dpr;
      const offsetX =
        Math.round(((width - cols * charWidth) / 2) * dpr) / dpr;
      const offsetY =
        Math.round(((height - rows * lineHeight) / 2) * dpr) / dpr;

      dots = [];
      levels = RAMP.split("").map(() => []);
      lines.forEach((line, row) => {
        for (let col = 0; col < line.length; col++) {
          const char = line[col];
          if (char === " ") continue;
          const level = Math.max(0, RAMP.indexOf(char));
          const sizeDev = Math.max(
            1,
            Math.round(
              (0.25 + 0.55 * ((level + 1) / RAMP.length)) * charWidth * dpr
            )
          );
          const dot = {
            level,
            x: offsetX + col * charWidth,
            y: offsetY + (row + 0.5) * lineHeight,
            ox: 0,
            oy: 0,
            size: sizeDev / dpr,
          };
          dots.push(dot);
          levels[level].push(dot);
        }
      });

      draw();
    };

    const onMove = (event: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      start();
    };

    const onLeave = () => {
      pointer = null;
      start();
    };

    build();
    const observer = new ResizeObserver(build);
    observer.observe(wrap);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [art, colors]);

  return (
    <div
      ref={wrapRef}
      className="flex h-full w-full items-center justify-center overflow-hidden"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="cursor-pointer" />
    </div>
  );
}
