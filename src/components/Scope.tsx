"use client";

import { useEffect, useRef } from "react";

// Fondo animado de la portada: rejilla de osciloscopio, espectro tipo OFDM
// y dos portadoras moduladas. Con «reducir movimiento» se dibuja un solo fotograma.
export function Scope() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let t = 0;
    let frameId = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      width = rect.width;
      height = rect.height;
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(35, 42, 51, 0.7)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
      }
      for (let y = 0; y < height; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
      }

      const bins = 64;
      const binWidth = width / bins;
      ctx.fillStyle = "rgba(110, 242, 192, 0.07)";
      for (let k = 0; k < bins; k++) {
        const a = 0.35 + 0.25 * Math.sin(k * 0.7 + t * 1.3) + 0.15 * Math.sin(k * 2.1 - t * 0.8);
        ctx.fillRect(k * binWidth + 2, height - a * height * 0.55, binWidth - 4, a * height * 0.55);
      }

      const carriers: [number, number, number, number][] = [
        [0.5, 1, 0.9, 1],
        [0.62, 0.6, 1.7, 0.35],
      ];
      for (const [center, amp, freq, alpha] of carriers) {
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = `rgba(110, 242, 192, ${alpha})`;
        for (let x = 0; x <= width; x += 3) {
          const envelope = 0.55 + 0.45 * Math.sin(x * 0.004 + t * 0.9);
          const y = height * center + Math.sin(x * 0.045 * freq - t * 4) * envelope * 46 * amp;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.shadowColor = "rgba(110, 242, 192, 0.6)";
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      t += 0.016;
      if (!reduce) frameId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    const onResize = () => { resize(); if (reduce) draw(); };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="scope" aria-hidden="true" />;
}
