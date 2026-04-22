import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

interface Trace {
  points: Point[];
  opacity: number;
  width: number;
}

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let traces: Trace[] = [];
    const nodeRadius = 2;
    const gridSpacing = 40;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initTraces();
    };

    const initTraces = () => {
      traces = [];
      const cols = Math.ceil(canvas.width / gridSpacing) + 1;
      const rows = Math.ceil(canvas.height / gridSpacing) + 1;

      for (let i = 0; i < 60; i++) {
        const startX = Math.floor(Math.random() * cols) * gridSpacing;
        const startY = Math.floor(Math.random() * rows) * gridSpacing;
        
        let currentX = startX;
        let currentY = startY;
        const points: Point[] = [{ x: currentX, y: currentY }];
        
        const segmentCount = Math.floor(Math.random() * 5) + 3;
        for (let j = 0; j < segmentCount; j++) {
          const dir = Math.floor(Math.random() * 8); // 8 directions (90 and 45 degrees)
          const length = (Math.floor(Math.random() * 3) + 1) * gridSpacing;
          
          let nextX = currentX;
          let nextY = currentY;

          switch(dir) {
            case 0: nextY -= length; break; // Up
            case 1: nextX += length; nextY -= length; break; // Up-Right
            case 2: nextX += length; break; // Right
            case 3: nextX += length; nextY += length; break; // Down-Right
            case 4: nextY += length; break; // Down
            case 5: nextX -= length; nextY += length; break; // Down-Left
            case 6: nextX -= length; break; // Left
            case 7: nextX -= length; nextY -= length; break; // Up-Left
          }
          
          points.push({ x: nextX, y: nextY });
          currentX = nextX;
          currentY = nextY;
        }

        traces.push({
          points,
          opacity: 0.03 + Math.random() * 0.05,
          width: Math.random() < 0.2 ? 1.5 : 0.8
        });
      }
    };

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      traces.forEach(trace => {
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);

        let maxProximity = 0;
        
        for (let i = 1; i < trace.points.length; i++) {
          const p = trace.points[i];
          ctx.lineTo(p.x, p.y);

          // Calculate proximity to mouse for the whole trace
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const proximity = Math.max(0, 1 - dist / 250);
          if (proximity > maxProximity) maxProximity = proximity;
        }

        const baseAlpha = trace.opacity;
        const revealAlpha = maxProximity * 0.8;
        const finalAlpha = Math.max(baseAlpha, revealAlpha);

        ctx.strokeStyle = `rgba(0, 255, 136, ${finalAlpha})`; // Tech Green
        ctx.lineWidth = trace.width;
        ctx.stroke();

        // Draw nodes at points
        trace.points.forEach((p, idx) => {
          if (idx === 0 || idx === trace.points.length - 1 || Math.random() < 0.3) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, nodeRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 255, 136, ${finalAlpha})`;
            ctx.fill();
            
            if (maxProximity > 0.4) {
              ctx.shadowBlur = 15 * maxProximity;
              ctx.shadowColor = 'rgba(0, 255, 136, 0.9)';
            } else {
              ctx.shadowBlur = 0;
            }
          }
        });
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
}
