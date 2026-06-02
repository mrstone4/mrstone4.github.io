import { useRef, useEffect } from 'react';

interface Trail {
  positions: { x: number; y: number }[];
  currentIndex: number;
  length: number;
  isDying: boolean;
  spawnTimer: number;
}

export default function TrailBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;
    let trails: Trail[] = [];
    const numTrails = 100;
    const spacing = 80 / 15;
    const spawnRate = 120;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const createTrail = (): Trail => ({
      positions: [],
      currentIndex: 0,
      length: 100,
      isDying: false,
      spawnTimer: 0,
    });

    const spawnNewLine = (trail: Trail) => {
      const startY = (Math.random() * 15) * spacing - 40 + height / 2;
      const startX = -40;
      trail.positions = new Array(100).fill(null).map(() => ({ x: startX, y: startY }));
      trail.currentIndex = 0;
      trail.isDying = false;
      trail.spawnTimer = 0;
    };

    const init = () => {
      resize();
      trails = [];
      for (let i = 0; i < numTrails; i++) {
        const trail = createTrail();
        trail.spawnTimer = Math.random() * spawnRate;
        trails.push(trail);
      }
    };

    const updateTrails = () => {
      for (let i = 0; i < trails.length; i++) {
        const trail = trails[i];

        if (!trail.positions.length || trail.positions.length < trail.length) {
          trail.spawnTimer++;
          if (trail.spawnTimer > spawnRate) {
            spawnNewLine(trail);
          }
          continue;
        }

        if (trail.isDying) {
          continue;
        }

        // Update: write current position, then advance, then increment index
        const point = trail.positions[trail.currentIndex];
        if (point) {
          point.x += 0.3;
        }

        trail.currentIndex = (trail.currentIndex + 1) % trail.length;

        if (trail.currentIndex === 99) {
          trail.isDying = true;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < trails.length; i++) {
        const trail = trails[i];
        if (!trail.positions.length) continue;

        const validPoints = trail.positions.filter((p) => p && p.x > -50);
        if (validPoints.length < 2) continue;

        ctx.beginPath();
        ctx.moveTo(validPoints[0].x, validPoints[0].y);

        for (let j = 1; j < validPoints.length; j++) {
          const prev = validPoints[j - 1];
          const curr = validPoints[j];
          const cpx = (prev.x + curr.x) / 2;
          const cpy = (prev.y + curr.y) / 2;
          ctx.quadraticCurveTo(prev.x, prev.y, cpx, cpy);
        }

        // Opacity based on dying state
        let alpha = 0.15;
        if (trail.isDying) {
          trail.spawnTimer += 0.003;
          alpha = Math.max(0, 0.15 - trail.spawnTimer * 0.5);
          if (alpha <= 0) {
            trail.positions = [];
            trail.isDying = false;
            trail.spawnTimer = 0;
            continue;
          }
        }

        // Warm white glow
        ctx.strokeStyle = `rgba(255, 248, 235, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Bloom-like glow
        ctx.save();
        ctx.strokeStyle = `rgba(255, 240, 210, ${alpha * 0.4})`;
        ctx.lineWidth = 6;
        ctx.shadowColor = 'rgba(255, 230, 180, 0.3)';
        ctx.shadowBlur = 20;
        ctx.stroke();
        ctx.restore();
      }
    };

    const animate = () => {
      updateTrails();
      draw();
      animationId = requestAnimationFrame(animate);
    };

    init();
    animate();

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
