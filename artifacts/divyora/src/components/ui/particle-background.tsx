import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: { x: number; y: number; size: number; speedY: number; opacity: number; life: number }[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const numParticles = Math.floor((window.innerWidth * window.innerHeight) / 15000); // Responsive amount
      
      for (let i = 0; i < numParticles; i++) {
        particles.push(createParticle());
      }
    };

    const createParticle = () => {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        speedY: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.5 + 0.1,
        life: Math.random() * 0.01 + 0.001
      };
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Light golden color
      ctx.fillStyle = "rgba(201, 168, 76, 1)";
      
      particles.forEach((p, index) => {
        // Move particle up slowly
        p.y -= p.speedY;
        
        // Pulse opacity
        p.opacity += Math.sin(Date.now() * p.life) * 0.01;
        
        // Keep opacity in bounds
        if (p.opacity < 0) p.opacity = 0;
        if (p.opacity > 0.6) p.opacity = 0.6;
        
        // Reset if off screen
        if (p.y < -10) {
          particles[index] = createParticle();
          particles[index].y = canvas.height + 10;
        }

        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Add a subtle glow
        ctx.shadowBlur = 5;
        ctx.shadowColor = "rgba(232, 184, 75, 0.8)";
      });
      
      animationFrameId = requestAnimationFrame(drawParticles);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    drawParticles();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[-1] pointer-events-none mix-blend-screen opacity-60"
    />
  );
}
