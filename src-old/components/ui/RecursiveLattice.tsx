import React, { useEffect, useRef } from 'react';

const RecursiveLattice: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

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

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const step = 80;
    const lineWeight = 0.5;
    const accentColor = '#5dffa8'; // Emerald Neon

    interface Node {
      x: number;
      y: number;
      active: number;
      lastPulse: number;
    }

    interface Handshake {
      startX: number;
      startY: number;
      endX: number;
      endY: number;
      progress: number;
      speed: number;
      color: string;
    }

    let nodes: Node[] = [];
    let handshakes: Handshake[] = [];
    let frameId: number;
    let scrollY = window.scrollY;

    const initNodes = () => {
      nodes = [];
      const cols = Math.ceil(canvas.width / step) + 1;
      const rows = Math.ceil(canvas.height / step) + 1;
      
      // Create nodes
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          nodes.push({ x: i * step, y: j * step, active: 0, lastPulse: 0 });
        }
      }
    };

    initNodes();

    const handleScroll = () => {
      const delta = window.scrollY - scrollY;
      scrollY = window.scrollY;
      if (Math.abs(delta) > 5 && handshakes.length < 20) {
        triggerRandomHandshake();
      }
    };
    window.addEventListener('scroll', handleScroll);

    const triggerRandomHandshake = () => {
      if (nodes.length === 0) return;
      const nodeA = nodes[Math.floor(Math.random() * nodes.length)];
      // Pick a neighbor by grid distance instead of filter
      const neighbors = nodes.filter(n => {
        const dx = Math.abs(n.x - nodeA.x);
        const dy = Math.abs(n.y - nodeA.y);
        return (dx === step && dy === 0) || (dx === 0 && dy === step);
      });
      const nodeB = neighbors[Math.floor(Math.random() * neighbors.length)];
      
      if (nodeB) {
        handshakes.push({
          startX: nodeA.x,
          startY: nodeA.y,
          endX: nodeB.x,
          endY: nodeB.y,
          progress: 0,
          speed: 0.03 + Math.random() * 0.03,
          color: accentColor
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 1. Static Mesh
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
      ctx.lineWidth = lineWeight;
      ctx.beginPath();
      for (let i = 0; i <= canvas.width; i += step) {
        ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height);
      }
      for (let j = 0; j <= canvas.height; j += step) {
        ctx.moveTo(0, j); ctx.lineTo(canvas.width, j);
      }
      ctx.stroke();

      // 2. Proximity
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      nodes.forEach(node => {
        const d2 = (node.x - mx) ** 2 + (node.y - my) ** 2;
        if (d2 < 10000) { // 100px range
          node.active = Math.max(node.active, 0.5);
          if (Math.random() > 0.99 && handshakes.length < 10) triggerRandomHandshake();
        }
        node.active *= 0.9;
        if (node.active > 0.01) {
          ctx.fillStyle = `rgba(93, 255, 168, ${node.active * 0.3})`;
          ctx.beginPath(); ctx.arc(node.x, node.y, 1, 0, Math.PI * 2); ctx.fill();
        }
      });

      // 3. Handshakes
      ctx.lineWidth = 1;
      handshakes = handshakes.filter(h => {
        h.progress += h.speed;
        const x = h.startX + (h.endX - h.startX) * h.progress;
        const y = h.startY + (h.endY - h.startY) * h.progress;

        ctx.strokeStyle = h.color;
        ctx.globalAlpha = Math.sin(h.progress * Math.PI) * 0.5;
        ctx.beginPath(); ctx.moveTo(h.startX, h.startY); ctx.lineTo(h.endX, h.endY); ctx.stroke();
        ctx.globalAlpha = 1;

        if (h.progress < 1) {
          ctx.fillStyle = h.color;
          ctx.beginPath(); ctx.arc(x, y, 1, 0, Math.PI * 2); ctx.fill();
        }
        return h.progress < 1;
      });

      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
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

export default RecursiveLattice;
