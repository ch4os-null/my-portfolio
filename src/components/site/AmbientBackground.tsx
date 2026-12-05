import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  depth: 0 | 1; // 0 = recessed background plane, 1 = crisp foreground plane
};

type DataPacket = {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
};

const BG_COLOR = "#07090b";
const FG_LINK_DIST = 148;
const BG_LINK_DIST = 120;
const CURSOR_LINK_DIST = 190;
const MAX_PACKETS = 14;
const SWEEP_CYCLE_MS = 9000;
const SWEEP_ACTIVE_MS = 2800;

const AmbientBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY || 0;
    let rafId: number | null = null;
    let nodes: NodePoint[] = [];
    let packets: DataPacket[] = [];
    let lastFrameTime = performance.now();
    let lastPacketSpawn = 0;

    const createNodes = (w: number, h: number): NodePoint[] => {
      const total = w < 640 ? 40 : w < 1024 ? 56 : 68;
      return Array.from({ length: total }, (_, idx) => {
        const isForeground = idx % 9 !== 0 && idx % 5 !== 0; // ~68% foreground, ~32% recessed background
        const depth: 0 | 1 = isForeground ? 1 : 0;
        const speedScale = depth === 1 ? 0.34 : 0.16;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * speedScale,
          vy: (Math.random() - 0.5) * speedScale,
          radius: depth === 1 ? 1.2 + Math.random() * 1.3 : 0.8 + Math.random() * 0.7,
          alpha: depth === 1 ? 0.36 + Math.random() * 0.38 : 0.16 + Math.random() * 0.14,
          depth,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
      packets = [];
    };

    resize();

    const drawFrame = (timeMs: number) => {
      const dt = Math.min(48, Math.max(8, timeMs - lastFrameTime));
      lastFrameTime = timeMs;

      ctx.fillStyle = BG_COLOR;
      ctx.fillRect(0, 0, width, height);

      const t = timeMs * 0.00024;
      const bgParallax = (scrollY * 0.065) % Math.max(height, 1);
      const fgParallax = (scrollY * 0.16) % Math.max(height, 1);

      // Slow-drifting radial emerald/teal ambient light orbs
      const orb1X = width * (0.24 + Math.sin(t) * 0.08);
      const orb1Y = height * (0.28 + Math.cos(t * 0.85) * 0.07) - bgParallax * 0.2;
      const orb1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, Math.max(width, height) * 0.48);
      orb1.addColorStop(0, "rgba(16, 185, 129, 0.09)");
      orb1.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * (0.76 + Math.cos(t * 0.7) * 0.08);
      const orb2Y = height * (0.68 + Math.sin(t * 0.9) * 0.08) - bgParallax * 0.15;
      const orb2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, Math.max(width, height) * 0.52);
      orb2.addColorStop(0, "rgba(6, 78, 59, 0.14)");
      orb2.addColorStop(1, "rgba(6, 78, 59, 0)");
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, width, height);

      // Subtle cursor radial glow
      if (pointer.active && !reduced) {
        const cursorGlow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 230);
        cursorGlow.addColorStop(0, "rgba(52, 211, 153, 0.08)");
        cursorGlow.addColorStop(1, "rgba(16, 185, 129, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // Periodic horizontal radar scan sweep every 9 seconds
      let sweepY = -9999;
      let sweepActive = false;
      if (!reduced) {
        const cyclePos = timeMs % SWEEP_CYCLE_MS;
        if (cyclePos < SWEEP_ACTIVE_MS) {
          sweepActive = true;
          const progress = cyclePos / SWEEP_ACTIVE_MS;
          sweepY = -90 + progress * (height + 180);

          const scanGrad = ctx.createLinearGradient(0, sweepY - 80, 0, sweepY + 12);
          scanGrad.addColorStop(0, "rgba(16, 185, 129, 0)");
          scanGrad.addColorStop(0.75, "rgba(16, 185, 129, 0.04)");
          scanGrad.addColorStop(0.96, "rgba(52, 211, 153, 0.09)");
          scanGrad.addColorStop(1, "rgba(52, 211, 153, 0)");
          ctx.fillStyle = scanGrad;
          ctx.fillRect(0, sweepY - 80, width, 92);

          ctx.strokeStyle = "rgba(52, 211, 153, 0.14)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, sweepY);
          ctx.lineTo(width, sweepY);
          ctx.stroke();
        }
      }

      // Update nodes & map dual-depth parallax screen Y
      const dtFactor = dt / 16.666;
      const screenNodes = nodes.map((node) => {
        if (!reduced) {
          node.x += node.vx * dtFactor;
          node.y += node.vy * dtFactor;

          if (node.x < 0) node.x = width;
          else if (node.x > width) node.x = 0;
          if (node.y < 0) node.y = height;
          else if (node.y > height) node.y = 0;

          if (node.depth === 1 && pointer.active) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 20 && dist < CURSOR_LINK_DIST) {
              const force = (1 - dist / CURSOR_LINK_DIST) * 0.011 * dtFactor;
              node.x += dx * force;
              node.y += dy * force;
            }
          }
        }

        const parallaxOffset = node.depth === 1 ? fgParallax : bgParallax;
        let drawY = (node.y - parallaxOffset) % height;
        if (drawY < 0) drawY += height;
        return { x: node.x, y: drawY, radius: node.radius, alpha: node.alpha, depth: node.depth };
      });

      // Draw recessed background plane links
      ctx.lineWidth = 0.65;
      for (let i = 0; i < screenNodes.length; i += 1) {
        const a = screenNodes[i];
        if (a.depth !== 0) continue;
        for (let j = i + 1; j < screenNodes.length; j += 1) {
          const b = screenNodes[j];
          if (b.depth !== 0) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < BG_LINK_DIST) {
            const strength = (1 - dist / BG_LINK_DIST) * 0.09;
            ctx.strokeStyle = `rgba(16, 185, 129, ${strength.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw foreground plane links & collect active pairs for packet spawning
      const activePairs: [number, number][] = [];
      ctx.lineWidth = 0.85;
      for (let i = 0; i < screenNodes.length; i += 1) {
        const a = screenNodes[i];
        if (a.depth !== 1) continue;
        for (let j = i + 1; j < screenNodes.length; j += 1) {
          const b = screenNodes[j];
          if (b.depth !== 1) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < FG_LINK_DIST) {
            activePairs.push([i, j]);
            const strength = (1 - dist / FG_LINK_DIST) * 0.2;
            ctx.strokeStyle = `rgba(16, 185, 129, ${strength.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Foreground cursor proximity links
        if (pointer.active && !reduced) {
          const cdist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (cdist < CURSOR_LINK_DIST) {
            const cStrength = (1 - cdist / CURSOR_LINK_DIST) * 0.36;
            ctx.strokeStyle = `rgba(52, 211, 153, ${cStrength.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Live Data Packets along active foreground edges (capped at 14)
      if (!reduced && activePairs.length > 0) {
        if (packets.length < MAX_PACKETS && timeMs - lastPacketSpawn > 240) {
          const pair = activePairs[Math.floor(Math.random() * activePairs.length)];
          const reverse = Math.random() > 0.5;
          packets.push({
            fromIdx: reverse ? pair[1] : pair[0],
            toIdx: reverse ? pair[0] : pair[1],
            progress: 0,
            speed: 0.008 + Math.random() * 0.008,
          });
          lastPacketSpawn = timeMs;
        }

        const nextPackets: DataPacket[] = [];
        for (let i = 0; i < packets.length; i += 1) {
          const packet = packets[i];
          const from = screenNodes[packet.fromIdx];
          const to = screenNodes[packet.toIdx];
          if (!from || !to) continue;

          const edgeDist = Math.hypot(to.x - from.x, to.y - from.y);
          if (edgeDist > FG_LINK_DIST * 1.15) continue;

          packet.progress += packet.speed * dtFactor;
          if (packet.progress >= 1) continue;

          const px = from.x + (to.x - from.x) * packet.progress;
          const py = from.y + (to.y - from.y) * packet.progress;
          const fade = Math.sin(packet.progress * Math.PI);

          ctx.fillStyle = `rgba(52, 211, 153, ${(0.25 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(52, 211, 153, ${(0.88 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fill();

          nextPackets.push(packet);
        }
        packets = nextPackets;
      }

      // Draw nodes (with brief radar-sweep and cursor glow boosts)
      for (let i = 0; i < screenNodes.length; i += 1) {
        const n = screenNodes[i];
        const nearCursor =
          n.depth === 1 && pointer.active && !reduced && Math.hypot(n.x - pointer.x, n.y - pointer.y) < CURSOR_LINK_DIST;

        let sweepBoost = 0;
        if (sweepActive) {
          const distToSweep = Math.abs(n.y - sweepY);
          if (distToSweep < 72) {
            sweepBoost = (1 - distToSweep / 72) * (n.depth === 1 ? 0.52 : 0.25);
          }
        }

        const finalAlpha = Math.min(0.95, n.alpha + sweepBoost);
        const radius = nearCursor ? n.radius * 1.35 : sweepBoost > 0.18 ? n.radius * 1.25 : n.radius;

        if (sweepBoost > 0.2 || nearCursor) {
          ctx.fillStyle = `rgba(52, 211, 153, ${(0.18 + sweepBoost * 0.25).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius * 2.3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle =
          nearCursor || sweepBoost > 0.22
            ? `rgba(52, 211, 153, ${finalAlpha.toFixed(2)})`
            : `rgba(16, 185, 129, ${finalAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduced) {
      drawFrame(0);
      const handleResizeStatic = () => {
        resize();
        drawFrame(0);
      };
      window.addEventListener("resize", handleResizeStatic);
      return () => {
        window.removeEventListener("resize", handleResizeStatic);
      };
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const loop = (now: number) => {
      drawFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none" />;
};

export default AmbientBackground;
