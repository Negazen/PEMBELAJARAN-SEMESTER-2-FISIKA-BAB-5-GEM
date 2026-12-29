import { useEffect, useRef } from 'react';

interface WaveCanvasProps {
  logFreq: number; // 5 (10^5 Hz Radio) to 20 (10^20 Hz Gamma)
  e0: number; // Electric field amplitude 100 to 2000 N/C
  refractiveIndex: number; // 1.0 vacuum, 1.33 water, 1.5 glass
  waveColor: string;
  playing: boolean;
}

export function WaveCanvas({
  logFreq,
  e0,
  refractiveIndex,
  waveColor,
  playing,
}: WaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(320, rect.width);
      const height = Math.max(240, rect.height);
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Clear background
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, width, height);

      // Subtle laboratory grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < width; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 40; gy < height; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Medium tint overlay when inside water or glass
      if (refractiveIndex > 1.01) {
        ctx.fillStyle =
          refractiveIndex > 1.4
            ? 'rgba(129, 140, 248, 0.08)'
            : 'rgba(14, 165, 233, 0.09)';
        ctx.fillRect(width * 0.08, 22, width * 0.84, height - 44);
        ctx.strokeStyle =
          refractiveIndex > 1.4
            ? 'rgba(129, 140, 248, 0.25)'
            : 'rgba(56, 189, 248, 0.28)';
        ctx.strokeRect(width * 0.08, 22, width * 0.84, height - 44);
      }

      // Visual cycles scale with log frequency & refractive index (higher n compresses wavelength!)
      const baseCycles = 1.4 + ((logFreq - 5) / 15) * 4.8;
      const visibleCycles = baseCycles * refractiveIndex;
      const speed = (1.6 + ((logFreq - 5) / 15) * 1.9) / refractiveIndex;

      if (playing && !prefersReduced) {
        phaseRef.current += dt * speed * Math.PI * 1.4;
      }

      const startX = width * 0.08;
      const endX = width * 0.92;
      const span = endX - startX;
      const centerY = height * 0.52;

      // Amplitude mapped cleanly from E0 (100..2000)
      const ampRatio = 0.28 + ((e0 - 100) / 1900) * 0.72;
      const eAmp = Math.min(height * 0.34, 96) * ampRatio;
      const bAmpX = eAmp * 0.36;
      const bAmpY = eAmp * 0.42;

      // Propagation axis (x)
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(startX - 10, centerY);
      ctx.lineTo(endX + 18, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Arrowhead for propagation direction
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(endX + 24, centerY);
      ctx.lineTo(endX + 13, centerY - 5);
      ctx.lineTo(endX + 13, centerY + 5);
      ctx.closePath();
      ctx.fill();

      // Origin E and B axes
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(startX, centerY + eAmp + 18);
      ctx.lineTo(startX, centerY - eAmp - 18);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
      ctx.beginPath();
      ctx.moveTo(startX - bAmpX * 1.15, centerY + bAmpY * 1.15);
      ctx.lineTo(startX + bAmpX * 1.15, centerY - bAmpY * 1.15);
      ctx.stroke();

      // Draw orthogonal vector sticks (sparse & clear)
      const stepCount = 34;
      for (let i = 0; i <= stepCount; i++) {
        const t = i / stepCount;
        const x = startX + t * span;
        const theta = t * visibleCycles * Math.PI * 2 - phaseRef.current;
        const s = Math.sin(theta);

        // E vector (vertical)
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, centerY);
        ctx.lineTo(x, centerY - s * eAmp);
        ctx.stroke();

        // B vector (oblique depth axis)
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.32)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, centerY);
        ctx.lineTo(x + s * bAmpX, centerY - s * bAmpY);
        ctx.stroke();
      }

      // Draw B-field wave curve (Amber)
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const samples = 220;
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const x = startX + t * span;
        const theta = t * visibleCycles * Math.PI * 2 - phaseRef.current;
        const s = Math.sin(theta);
        const px = x + s * bAmpX;
        const py = centerY - s * bAmpY;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Draw E-field wave curve (Spectrum band accent or azure)
      ctx.strokeStyle = waveColor;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const x = startX + t * span;
        const theta = t * visibleCycles * Math.PI * 2 - phaseRef.current;
        const py = centerY - Math.sin(theta) * eAmp;
        if (i === 0) ctx.moveTo(x, py);
        else ctx.lineTo(x, py);
      }
      ctx.stroke();

      // Wavelength bracket marker (showing one full λ on the canvas)
      const oneLambdaPx = span / visibleCycles;
      if (oneLambdaPx < span * 0.72) {
        const bx1 = startX + span * 0.12;
        const bx2 = bx1 + oneLambdaPx;
        const by = height - 28;
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.7)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(bx1, by - 5);
        ctx.lineTo(bx1, by + 5);
        ctx.moveTo(bx1, by);
        ctx.lineTo(bx2, by);
        ctx.moveTo(bx2, by - 5);
        ctx.lineTo(bx2, by + 5);
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '500 11px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('1 panjang gelombang (λ)', (bx1 + bx2) / 2, by - 8);
      }

      // Clean legend labels inside canvas
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = waveColor;
      ctx.fillText('E  Medan listrik (vertikal)', startX, 40);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('B  Medan magnet (mendatar ⊥ E)', startX + 215, 40);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText('Arah rambat →', endX + 18, centerY + 18);

      ctx.restore();
      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [logFreq, e0, refractiveIndex, waveColor, playing]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[290px] sm:h-[330px] block rounded-xl"
      aria-label="Simulasi animasi gelombang elektromagnetik transversal E tegak lurus B"
    />
  );
}
