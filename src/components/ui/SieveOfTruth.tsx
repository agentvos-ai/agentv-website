import React, { useEffect, useRef } from 'react';

const SieveOfTruth: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    let particles: any[] = [];
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < 150; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.floor(Math.random() * 3),
          targetX: Math.round((Math.random() * canvas.width) / 60) * 60,
          speed: 1 + Math.random() * 2
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = Date.now() * 0.001;
      const py1 = canvas.height * 0.3;
      const py2 = canvas.height * 0.7;

      // Draw Planes
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.beginPath();
      ctx.moveTo(0, py1); ctx.lineTo(canvas.width, py1);
      ctx.moveTo(0, py2); ctx.lineTo(canvas.width, py2);
      ctx.stroke();

      particles.forEach(p => {
        p.y += p.speed;
        if (p.y > canvas.height) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
          p.targetX = Math.round((Math.random() * canvas.width) / 60) * 60;
        }

        let color = 'rgba(148, 163, 184, 0.2)';
        if (p.y < py1) {
          p.x += Math.sin(time + p.y * 0.05) * 0.3;
        } else if (p.y < py2) {
          color = 'rgba(94, 234, 212, 0.3)';
          p.x += (p.targetX - p.x) * 0.02;
        } else {
          color = 'rgba(93, 255, 168, 0.5)';
          p.x += (p.targetX - p.x) * 0.08;
        }

        ctx.fillStyle = color;
        const size = (p.z + 1) * 1.2;
        ctx.fillRect(p.x - size/2, p.y - size/2, size, size);
      });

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
      className="fixed inset-0 pointer-events-none z-0 opacity-50"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default SieveOfTruth;
