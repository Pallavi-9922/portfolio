"use client";
import { useEffect, useRef } from "react";

export default function ParticleText({ text = "Lakshmi Pallavi", fontSize = 170, spacing = 10 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const mouse = { x: 0, y: 0, radius: 100 };
    let particles = [];
    let flowerImages = [];

    // Load flower images
    const flowerSources = [
      "/flowers/flower1.svg",
      "/flowers/flower2.svg",
      "/flowers/flower3.svg",
      "/flowers/flower4.svg",
    ];

    flowerImages = flowerSources.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    }

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    function drawTextAndCreateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `bold ${fontSize}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = "white";
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);

      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      particles = [];

      for (let y = 0; y < canvas.height; y += spacing) {
        for (let x = 0; x < canvas.width; x += spacing) {
          const i = (y * canvas.width + x) * 4 + 3;
          if (data[i] > 128) {
            particles.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              baseX: x,
              baseY: y,
              vx: 0,
              vy: 0,
              size: 20 + Math.random() * 10,
              density: Math.random() * 30 + 1,
              img: flowerImages[Math.floor(Math.random() * flowerImages.length)],
            });
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          p.vx -= Math.cos(angle) * force * p.density;
          p.vy -= Math.sin(angle) * force * p.density;
        }

        const dx0 = p.baseX - p.x;
        const dy0 = p.baseY - p.y;
        p.vx += dx0 * 0.02;
        p.vy += dy0 * 0.02;
        p.vx *= 0.9;
        p.vy *= 0.9;
        p.x += p.vx;
        p.y += p.vy;

        // Draw the flower image
        ctx.drawImage(p.img, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      requestAnimationFrame(animate);
    }

    function initParticles() {
      drawTextAndCreateParticles();
      animate();
    }

    resize();

    return () => window.removeEventListener("resize", resize);
  }, [text, fontSize, spacing]);

  return <canvas ref={canvasRef} className="w-full h-full fixed top-0 left-0 z-0" />;
}
