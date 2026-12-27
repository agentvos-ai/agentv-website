import React, { useEffect, useRef } from 'react';

const DeterministicLoom: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl');
    if (!gl) return;

    let frameId: number;

    // WebGL Shader Source
    const vsSource = `
      attribute vec2 aPosition;
      void main() {
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      uniform vec2 uResolution;
      uniform float uTime;

      void main() {
        vec2 uv = gl_FragCoord.xy / uResolution.xy;
        float ratio = uResolution.x / uResolution.y;
        uv.x *= ratio;

        vec3 color = vec3(0.03, 0.035, 0.04); // Obsidian base

        // 1. Microscopic Architectural Grid
        float gridRes = 60.0; 
        vec2 guv = fract(uv * gridRes);
        float gridLines = step(0.99, guv.x) + step(0.99, guv.y);
        color += gridLines * 0.04;

        // 2. Intersection Gates (Subtle glow at nodes)
        float gate = step(0.985, guv.x) * step(0.985, guv.y);
        color += gate * 0.08;

        // 3. Deterministic Data Packets
        float t = uTime * 0.4;
        
        // Vertical Logic (Faded Neon Blue)
        for(int i = 0; i < 8; i++) {
            float xOffset = (float(i) * 0.125 + 0.06) * ratio;
            float pos = fract(uv.y + t + float(i) * 0.17);
            float packet = step(0.996, pos);
            float onPath = step(abs(uv.x - xOffset), 0.0006);
            
            float isIntersect = step(0.97, fract(uv.y * gridRes));
            color += packet * onPath * (0.6 + isIntersect * 2.0) * vec3(0.4, 0.7, 1.0);
        }

        // Horizontal Logic (Faded Neon Teal)
        for(int i = 0; i < 8; i++) {
            float yOffset = float(i) * 0.125 + 0.06;
            float pos = fract(uv.x - t + float(i) * 0.23);
            float packet = step(0.996, pos);
            float onPath = step(abs(uv.y - yOffset), 0.0006);
            
            float isIntersect = step(0.97, fract(uv.x * gridRes));
            color += packet * onPath * (0.6 + isIntersect * 2.0) * vec3(0.36, 0.92, 0.75);
        }

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    // Initialize Shaders
    const createShader = (gl: WebGLRenderingContext, type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        return null;
      }
      return shader;
    };

    const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    const program = gl.createProgram();
    if (!program || !vs || !fs) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    // Full-screen Quad
    const positions = new Float32Array([
      -1.0, -1.0, 1.0, -1.0, -1.0, 1.0,
      -1.0, 1.0, 1.0, -1.0, 1.0, 1.0,
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const positionLoc = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    const resolutionLoc = gl.getUniformLocation(program, 'uResolution');
    const timeLoc = gl.getUniformLocation(program, 'uTime');

    const render = (time: number) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, time * 0.001);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2 for performance
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    frameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 z-0 pointer-events-none" 
      style={{ width: '100%', height: '100%' }}
    />
  );
};

export default DeterministicLoom;
