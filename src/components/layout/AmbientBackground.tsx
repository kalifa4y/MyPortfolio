import React, { useEffect, useRef } from 'react';

function drawWoodBackdrop(canvas: HTMLCanvasElement, width: number, height: number): void {
  const ctx = canvas.getContext('2d');
  if (!ctx || width <= 0 || height <= 0) return;

  const scale = 0.5;
  const w = Math.max(1, Math.floor(width * scale));
  const h = Math.max(1, Math.floor(height * scale));
  canvas.width = w;
  canvas.height = h;

  // Base black / deep dark blue gradient
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, '#050507');
  baseGrad.addColorStop(0.45, '#070C18');
  baseGrad.addColorStop(0.8, '#0B1326');
  baseGrad.addColorStop(1, '#050507');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle diagonal deep-blue & pure-red wood rings / fibers
  const knotX = w * 0.22;
  const knotY = h * 0.34;
  const lineCount = 44;

  for (let i = 0; i < lineCount; i++) {
    const progress = i / lineCount;
    const baseY = progress * h * 1.35 - h * 0.18;
    const isWarmAccent = i % 7 === 0;

    ctx.beginPath();
    ctx.lineWidth = isWarmAccent ? 2.2 : 3.4;
    ctx.strokeStyle = isWarmAccent
      ? 'rgba(220, 38, 38, 0.045)'
      : i % 2 === 0
        ? 'rgba(11, 19, 38, 0.62)'
        : 'rgba(7, 12, 24, 0.78)';

    const steps = 28;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = t * w;
      const dx = x - knotX;
      const dy = baseY - knotY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const knotPull = Math.exp(-dist / (w * 0.28)) * 28 * Math.sin(progress * Math.PI * 2);
      const wave =
        Math.sin(t * Math.PI * 2.4 + progress * 5.2) * 18 +
        Math.cos(t * Math.PI * 4.1 - progress * 3.1) * 8 +
        knotPull;
      const y = baseY + wave;

      if (s === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  // Soft pure-red depth glow in upper-left corner
  const warmGlow = ctx.createRadialGradient(w * 0.16, h * 0.18, 0, w * 0.16, h * 0.18, w * 0.55);
  warmGlow.addColorStop(0, 'rgba(220, 38, 38, 0.07)');
  warmGlow.addColorStop(0.55, 'rgba(11, 19, 38, 0.2)');
  warmGlow.addColorStop(1, 'rgba(5, 5, 7, 0)');
  ctx.fillStyle = warmGlow;
  ctx.fillRect(0, 0, w, h);
}

function drawNoiseGrain(canvas: HTMLCanvasElement, width: number, height: number): void {
  const ctx = canvas.getContext('2d');
  if (!ctx || width <= 0 || height <= 0) return;

  const w = Math.max(1, Math.min(width, 960));
  const h = Math.max(1, Math.min(height, 640));
  canvas.width = w;
  canvas.height = h;

  const imageData = ctx.createImageData(w, h);
  const data = imageData.data;

  // Deterministic LCG PRNG for crisp procedural film grain (zero data URIs)
  let seed = 0x5f3759df;
  const alpha = Math.round(0.1 * 255);

  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const lum = (seed >>> 24) & 0xff;
    data[i] = lum;
    data[i + 1] = lum;
    data[i + 2] = lum;
    data[i + 3] = alpha;
  }

  ctx.putImageData(imageData, 0, 0);
}

export const AmbientBackground: React.FC = () => {
  const woodCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const grainCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let resizeTimer: number | null = null;

    const renderLayers = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      if (woodCanvasRef.current) {
        drawWoodBackdrop(woodCanvasRef.current, width, height);
      }
      if (grainCanvasRef.current) {
        drawNoiseGrain(grainCanvasRef.current, width, height);
      }
    };

    renderLayers();

    const handleResize = () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(renderLayers, 150);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <canvas ref={woodCanvasRef} className="ambient-wood-canvas" aria-hidden="true" />
      <canvas ref={grainCanvasRef} className="ambient-grain-canvas" aria-hidden="true" />
    </div>
  );
};
