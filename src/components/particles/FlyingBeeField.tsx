import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../motion/prefs';

type TrailPixel = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  tall?: number;
  life: number;
  maxLife: number;
  color: string;
  hollow: boolean;
};

/**
 * Site-wide roaming overlay using the user's actual bee graphic (/bee-sprite.png),
 * animated with live hover/flutter motion, flight path, cursor avoidance,
 * and shedding golden/cream pixel particles.
 */
export function FlyingBeeField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const beeImg = new Image();
    let imgReady = false;
    beeImg.onload = () => {
      imgReady = true;
    };
    beeImg.src = '/bee-sprite.png';

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = ['#F5B82E', '#E4B53C', '#F2DD92', '#FFF7D6'];
    const trail: TrailPixel[] = [];

    // Start clearly visible in the upper-center/right area of the hero
    let bx = width * 0.56;
    let by = height * 0.34;
    let prevBx = bx;
    let prevBy = by;
    let angle = -0.08;
    let facing = 1; // 1 = facing left (native sprite orientation), -1 = facing right
    let mouseX = -9999;
    let mouseY = -9999;
    let lastScrollY = window.scrollY;
    let scrollImpulse = 0;

    const spawnPixel = (x: number, y: number, vx: number, vy: number, burst = false) => {
      if (trail.length > 170) trail.shift();
      const tallStreak = !burst && Math.random() > 0.85;
      trail.push({
        x,
        y,
        vx,
        vy,
        size: burst ? 4 + Math.random() * 6 : 3.5 + Math.random() * 5.5,
        tall: tallStreak ? 14 + Math.random() * 20 : undefined,
        life: 0,
        maxLife: burst ? 0.8 + Math.random() * 0.6 : 0.95 + Math.random() * 0.85,
        color: colors[Math.floor(Math.random() * colors.length)],
        hollow: !tallStreak && Math.random() > 0.55,
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onClick = (e: MouseEvent) => {
      if (reduced) return;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + Math.random() * 0.4;
        const spd = 35 + Math.random() * 75;
        spawnPixel(e.clientX, e.clientY, Math.cos(a) * spd, Math.sin(a) * spd, true);
      }
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollImpulse = Math.max(-240, Math.min(240, scrollImpulse + dy * 0.35));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let emitAcc = 0;

    const drawBee = (x: number, y: number, t: number, dir: number, tilt: number) => {
      if (!imgReady) return;
      const targetW = width < 640 ? 96 : 132;
      const targetH = targetW * (beeImg.naturalHeight / Math.max(beeImg.naturalWidth, 1));
      const flutter = Math.sin(t * 24);

      ctx.save();
      ctx.translate(x, y);

      // Warm butter-cream backlight so the actual black halftone/pixel bee pops cleanly on dark sections
      const halo = ctx.createRadialGradient(0, 0, targetW * 0.08, 0, 0, targetW * 0.62);
      halo.addColorStop(0, 'rgba(242, 221, 146, 0.34)');
      halo.addColorStop(0.55, 'rgba(228, 181, 60, 0.14)');
      halo.addColorStop(1, 'rgba(228, 181, 60, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, targetW * 0.62, 0, Math.PI * 2);
      ctx.fill();

      ctx.scale(dir, 1);
      ctx.rotate(tilt + flutter * 0.02);
      ctx.scale(1 - flutter * 0.022, 1 + flutter * 0.042);

      ctx.shadowColor = 'rgba(242, 221, 146, 0.65)';
      ctx.shadowBlur = 10;
      ctx.drawImage(beeImg, -targetW / 2, -targetH / 2, targetW, targetH);

      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;
      if (!reduced) elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      if (reduced) {
        bx = width * 0.76;
        by = Math.min(height * 0.3, 240);
        drawBee(bx, by, 0, 1, -0.06);
        raf = imgReady ? 0 : requestAnimationFrame(renderFrame);
        return;
      }

      // Smooth roaming path across the entire viewport
      const marginX = Math.min(130, width * 0.14);
      const marginY = Math.min(120, height * 0.16);
      const spanX = Math.max(width - marginX * 2, 160);
      const spanY = Math.max(height - marginY * 2, 180);

      let targetX =
        marginX +
        spanX * (0.5 + 0.43 * Math.sin(elapsed * 0.32 + 0.3) * Math.cos(elapsed * 0.15));
      let targetY =
        marginY +
        spanY * (0.44 + 0.35 * Math.sin(elapsed * 0.48 + 0.85)) +
        Math.sin(elapsed * 3.1) * 9 -
        scrollImpulse * 0.32;

      targetY = Math.max(100, Math.min(height - 75, targetY));

      // Gentle cursor dodge when mouse comes close
      const dxM = targetX - mouseX;
      const dyM = targetY - mouseY;
      const distM = Math.hypot(dxM, dyM);
      if (distM < 150 && distM > 1) {
        const push = ((150 - distM) / 150) * 90;
        targetX += (dxM / distM) * push;
        targetY += (dyM / distM) * push;
      }

      prevBx = bx;
      prevBy = by;
      const smooth = 1 - Math.exp(-dt * 2.5);
      bx += (targetX - bx) * smooth;
      by += (targetY - by) * smooth;
      scrollImpulse *= Math.exp(-dt * 4);

      const vx = (bx - prevBx) / Math.max(dt, 0.001);
      const vy = (by - prevBy) / Math.max(dt, 0.001);
      if (Math.abs(vx) > 6) {
        facing = vx < 0 ? 1 : -1;
      }
      const speed = Math.hypot(vx, vy);
      angle = Math.max(-0.28, Math.min(0.28, (vy / Math.max(speed, 75)) * 0.25 * facing));

      // Shed matching golden/cream pixel particles behind the roaming bee
      emitAcc += dt * (14 + Math.min(speed * 0.045, 20));
      while (emitAcc >= 1) {
        emitAcc -= 1;
        const tailOffset = facing * 34;
        spawnPixel(
          bx + tailOffset + (Math.random() - 0.5) * 24,
          by + (Math.random() - 0.5) * 24,
          -vx * 0.12 + (Math.random() - 0.5) * 20,
          -vy * 0.12 + (Math.random() - 0.5) * 20,
        );
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          trail.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.985;
        p.vy *= 0.985;
        const alpha = 1 - p.life / p.maxLife;
        const s = p.size * (0.45 + 0.55 * alpha);
        ctx.save();
        ctx.globalAlpha = alpha * 0.88;
        if (p.tall) {
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x - s / 3, p.y - (p.tall * alpha) / 2, Math.max(2, s * 0.55), p.tall * alpha);
        } else if (p.hollow) {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.3;
          ctx.strokeRect(p.x - s / 2, p.y - s / 2, s, s);
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
        }
        ctx.restore();
      }

      drawBee(bx, by, elapsed, facing, angle);
      raf = requestAnimationFrame(renderFrame);
    };

    raf = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="flying-bee-layer" aria-hidden="true" />;
}
