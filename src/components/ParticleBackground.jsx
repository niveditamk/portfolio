import React, { useEffect, useRef } from 'react';

/**
 * Lightweight 3D perspective particle constellation optimized for integrated GPUs.
 * Respects `prefers-reduced-motion` and pauses automatically when tab is hidden.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const particleCount = prefersReducedMotion ? 22 : isMobile ? 34 : 64;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = null;
    let mouseX = 0;
    let mouseY = 0;

    const focalLength = 420;
    const depthMax = 750;

    const particles = Array.from({ length: particleCount }, (_, idx) => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * depthMax + 60,
      vz: 0.35 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: 1.3 + Math.random() * 1.8,
      hue: idx % 3 === 0 ? '34, 211, 238' : idx % 2 === 0 ? '192, 132, 252' : '168, 85, 247',
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      mouseX = (e.clientX / width - 0.5) * 80;
      mouseY = (e.clientY / height - 0.5) * 80;
    };

    window.addEventListener('resize', onResize, { passive: true });
    if (!isMobile && !prefersReducedMotion) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;

      const projected = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.z -= p.vz;
          p.x += p.vx;
          p.y += p.vy;
          if (p.z <= 40) {
            p.z = depthMax;
            p.x = (Math.random() - 0.5) * width * 1.4;
            p.y = (Math.random() - 0.5) * height * 1.4;
          }
        }

        const scale = focalLength / (focalLength + p.z);
        const sx = cx + (p.x - mouseX * (1 - scale)) * scale;
        const sy = cy + (p.y - mouseY * (1 - scale)) * scale;
        const alpha = Math.max(0.08, Math.min(0.85, (1 - p.z / depthMax) * 0.9));

        if (sx >= -30 && sx <= width + 30 && sy >= -30 && sy <= height + 30) {
          projected.push({ sx, sy, scale, alpha, hue: p.hue, r: p.radius * scale });
        }
      }

      // Subtle neural network edges between nearby projected points
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15500) {
            const lineAlpha = (1 - distSq / 15500) * 0.16 * Math.min(a.alpha, b.alpha);
            ctx.strokeStyle = `rgba(168, 85, 247, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(0.9, p.r * 1.35), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion && !document.hidden) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibility = () => {
      if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && !prefersReducedMotion && !animId) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    drawFrame();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
