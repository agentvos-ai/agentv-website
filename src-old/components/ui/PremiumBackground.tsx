import React, { useEffect, useRef } from 'react';

interface PremiumBackgroundProps {
  opacity?: number;
  canvasOpacity?: number;
}

const PremiumBackground: React.FC<PremiumBackgroundProps> = ({ 
  opacity = 0.3, 
  canvasOpacity = 0.4 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const drawBackground = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = Date.now() * 0.001;
      
      const step = 40; // Larger, more stable grid
      const columns = Math.ceil(canvas.width / step);
      const rows = Math.ceil(canvas.height / step);

      // 1. Static Base Grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      
      ctx.beginPath();
      for (let i = 0; i <= columns; i++) {
        ctx.moveTo(i * step, 0);
        ctx.lineTo(i * step, canvas.height);
      }
      for (let j = 0; j <= rows; j++) {
        ctx.moveTo(0, j * step);
        ctx.lineTo(canvas.width, j * step);
      }
      ctx.stroke();

      // 2. Scanning Laser Lines
      const scanY = (time * 150) % canvas.height;
      const scanX = (time * 200) % canvas.width;

      ctx.strokeStyle = 'rgba(94, 234, 212, 0.15)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(99, 102, 241, 0.1)';
      ctx.beginPath();
      ctx.moveTo(scanX, 0);
      ctx.lineTo(scanX, canvas.height);
      ctx.stroke();

      // 3. Pulsing 'Verified' Nodes
      for (let i = 0; i < 15; i++) {
        const seed = Math.sin(i * 1000);
        const nodeX = Math.floor(Math.abs(seed * columns)) * step;
        const nodeY = Math.floor(Math.abs(Math.cos(i * 500) * rows)) * step;
        
        const pulse = (Math.sin(time + i) + 1) / 2;
        if (pulse > 0.8) {
          ctx.fillStyle = `rgba(94, 234, 212, ${(pulse - 0.8) * 2})`;
          ctx.beginPath();
          ctx.arc(nodeX, nodeY, 3, 0, Math.PI * 2);
          ctx.fill();
          
          // Outer glow
          ctx.strokeStyle = `rgba(94, 234, 212, ${(pulse - 0.8)})`;
          ctx.beginPath();
          ctx.arc(nodeX, nodeY, 10 * pulse, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      requestAnimationFrame(drawBackground);
    };

    const animationFrame = requestAnimationFrame(drawBackground);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      {/* Iridescent Rainbow Band */}
      <div 
        className="fixed -top-[20%] -left-[10%] w-[120%] h-[60%] blur-[160px] pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 0, 255, 0.2), rgba(0, 255, 255, 0.2), rgba(0, 255, 0, 0.2), rgba(255, 255, 0, 0.2))',
          transform: 'rotate(-10deg)',
          opacity
        }}
      />
      
      {/* Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-accent-blue/5 blur-[180px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-accent-purple/5 blur-[180px] rounded-full" />
      </div>

      {/* Canvas Mesh */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 pointer-events-none" 
        style={{ opacity: canvasOpacity }} 
      />
    </>
  );
};

export default PremiumBackground;
