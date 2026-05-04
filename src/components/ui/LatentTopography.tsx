import React, { useEffect, useRef } from 'react';

const LatentTopography: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const cols = 40;
    const rows = 40;
    const spacing = 40;
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = Date.now() * 0.0005;

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 0.5;

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Project 3D points
      const points: { x: number, y: number, z: number, px: number, py: number }[][] = [];

      for (let i = 0; i < cols; i++) {
        points[i] = [];
        for (let j = 0; j < rows; j++) {
          const x = (i - cols / 2) * spacing;
          const z = (j - rows / 2) * spacing;
          
          // Latent Noise / Topography Logic
          const h1 = Math.sin(i * 0.2 + time) * Math.cos(j * 0.2 + time);
          const h2 = Math.sin(i * 0.1 - time * 0.5) * 0.5;
          const h3 = Math.cos((i + j) * 0.05 + time * 0.8) * 0.3;
          const height = (h1 + h2 + h3) * 60;

          // Simple 3D Projection
          const scale = 800 / (800 + z + 400);
          const px = cx + x * scale;
          const py = cy + (height - 200) * scale + 200;

          points[i][j] = { x, y: height, z, px, py };
        }
      }

      // Draw Wireframe Lines
      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const p = points[i][j];
          
          // Connect to right
          if (i < cols - 1) {
            const pr = points[i+1][j];
            ctx.moveTo(p.px, p.py);
            ctx.lineTo(pr.px, pr.py);
          }
          
          // Connect to bottom
          if (j < rows - 1) {
            const pb = points[i][j+1];
            ctx.moveTo(p.px, p.py);
            ctx.lineTo(pb.px, pb.py);
          }
        }
      }
      ctx.stroke();

      // High-frequency detail (nodes at intersections)
      ctx.fillStyle = 'rgba(94, 234, 212, 0.15)';
      for (let i = 0; i < cols; i += 2) {
        for (let j = 0; j < rows; j += 2) {
          const p = points[i][j];
          if (Math.abs(p.y) > 30) {
            ctx.beginPath();
            ctx.arc(p.px, p.py, 0.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      frameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0" 
      style={{ background: 'transparent' }}
    />
  );
};

export default LatentTopography;
