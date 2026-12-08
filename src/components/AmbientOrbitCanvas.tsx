import { useEffect, useRef } from 'react';

interface AmbientOrbitCanvasProps {
  isInView: boolean;
}

function isDarkActive(): boolean {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark') return true;
  if (attr === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export default function AmbientOrbitCanvas({ isInView }: AmbientOrbitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let dark = isDarkActive();

    const nodes: { theta: number; phi: number }[] = [];
    const nodeCount = 34;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      nodes.push({
        phi: Math.acos(y),
        theta: goldenAngle * i,
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!width || !height) return;
      mouseX = (e.clientX / width - 0.5) * 0.25;
      mouseY = (e.clientY / height - 0.5) * 0.25;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    let angle = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 768;
      const cx = isMobile ? width * 0.5 : width * 0.74;
      const cy = isMobile ? height * 0.34 : height * 0.5;
      const radius = Math.min(width, height) * (isMobile ? 0.26 : 0.3);

      const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.6);
      if (dark) {
        grad.addColorStop(0, 'rgba(0, 166, 255, 0.14)');
        grad.addColorStop(0.5, 'rgba(0, 112, 242, 0.05)');
        grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
      } else {
        grad.addColorStop(0, 'rgba(0, 112, 242, 0.1)');
        grad.addColorStop(0.5, 'rgba(2, 132, 199, 0.04)');
        grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.25, radius * 0.36, -0.25 + mouseY * 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = dark ? 'rgba(0, 229, 255, 0.18)' : 'rgba(0, 112, 242, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const projected = nodes.map((n) => {
        const t = n.theta + angle + mouseX;
        const x = radius * Math.sin(n.phi) * Math.cos(t);
        const y =
          radius * Math.cos(n.phi) * Math.cos(mouseY * 0.6) -
          radius * Math.sin(n.phi) * Math.sin(t) * Math.sin(mouseY * 0.6);
        const z = radius * Math.sin(n.phi) * Math.sin(t);
        return { x: cx + x, y: cy + y, z };
      });

      ctx.lineWidth = 0.75;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius * 0.68) {
            const depth = (projected[i].z + projected[j].z) / (2 * radius);
            const alpha = Math.max(0.05, (depth + 1) * (dark ? 0.14 : 0.18));
            ctx.strokeStyle = dark
              ? `rgba(0, 166, 255, ${alpha.toFixed(3)})`
              : `rgba(0, 112, 242, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of projected) {
        const depth = (p.z / radius + 1) * 0.5;
        ctx.fillStyle = dark
          ? `rgba(0, 229, 255, ${(0.2 + depth * 0.55).toFixed(3)})`
          : `rgba(0, 112, 242, ${(0.22 + depth * 0.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5 + depth * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion && isInView) {
        angle += 0.0032;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const observer = new MutationObserver(() => {
      dark = isDarkActive();
      if (reducedMotion || !isInView) renderFrame();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onScheme = () => {
      dark = isDarkActive();
      if (reducedMotion || !isInView) renderFrame();
    };
    media.addEventListener('change', onScheme);

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      media.removeEventListener('change', onScheme);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [isInView]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
