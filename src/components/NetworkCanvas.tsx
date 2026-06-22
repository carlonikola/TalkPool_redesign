"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  type: "hub" | "node" | "edge";
  pulsePhase: number;
}

export function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const handleResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    window.addEventListener("resize", handleResize);

    // Create nodes
    const nodeCount = 12;
    const nodes: Node[] = [];

    // Central hub
    nodes.push({
      x: width * 0.5, y: height * 0.5,
      vx: 0, vy: 0,
      radius: 8, type: "hub", pulsePhase: 0,
    });

    // Surrounding nodes
    for (let i = 0; i < nodeCount - 1; i++) {
      const angle = (i / (nodeCount - 1)) * Math.PI * 2;
      const dist = 0.25 + Math.random() * 0.15;
      nodes.push({
        x: width * 0.5 + Math.cos(angle) * width * dist,
        y: height * 0.5 + Math.sin(angle) * height * dist,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: i < 4 ? 5 : 3,
        type: i < 4 ? "node" : "edge",
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Edges: hub connected to all, plus ring
    const edges: [number, number][] = [];
    for (let i = 1; i < nodes.length; i++) {
      edges.push([0, i]);
    }
    // Some cross-connections
    edges.push([1, 2], [2, 3], [3, 4], [4, 1], [5, 8], [6, 9], [7, 10]);

    // Packet state per edge
    const packets = edges.map(() => ({
      progress: Math.random(),
      speed: 0.003 + Math.random() * 0.004,
      active: Math.random() > 0.4,
    }));

    const draw = () => {
      frameRef.current++;
      const t = frameRef.current;

      ctx.clearRect(0, 0, width, height);

      // Drift nodes gently
      nodes.forEach((n, i) => {
        if (i === 0) return; // Hub stays
        n.x += n.vx;
        n.y += n.vy;
        // Bounce softly within bounds
        const margin = 40;
        if (n.x < margin || n.x > width - margin) n.vx *= -1;
        if (n.y < margin || n.y > height - margin) n.vy *= -1;
      });

      // Draw dot grid
      ctx.fillStyle = "rgba(14,165,233,0.12)";
      const step = 40;
      for (let gx = 0; gx < width; gx += step) {
        for (let gy = 0; gy < height; gy += step) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw edges
      edges.forEach(([a, b], i) => {
        const na = nodes[a];
        const nb = nodes[b];
        const dx = nb.x - na.x;
        const dy = nb.y - na.y;

        // Base line
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = "rgba(14,165,233,0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Dashed animated line
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = "rgba(34,211,238,0.35)";
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 8]);
        ctx.lineDashOffset = -(t * 1.5);
        ctx.stroke();
        ctx.setLineDash([]);

        // Packet
        const pkt = packets[i];
        if (pkt.active) {
          pkt.progress += pkt.speed;
          if (pkt.progress > 1) {
            pkt.progress = 0;
            pkt.active = Math.random() > 0.1;
          }
          const px = na.x + dx * pkt.progress;
          const py = na.y + dy * pkt.progress;

          const grad = ctx.createRadialGradient(px, py, 0, px, py, 6);
          grad.addColorStop(0, "rgba(34,211,238,0.9)");
          grad.addColorStop(1, "rgba(34,211,238,0)");
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = "#22d3ee";
          ctx.fill();
        } else if (Math.random() < 0.005) {
          pkt.active = true;
          pkt.progress = 0;
        }
      });

      // Draw nodes
      nodes.forEach((n, i) => {
        const pulse = Math.sin(t * 0.04 + n.pulsePhase) * 0.5 + 0.5;
        const isHub = n.type === "hub";
        const color = isHub ? "#0ea5e9" : n.type === "node" ? "#22d3ee" : "#38bdf8";

        // Outer glow
        const glowR = n.radius * (4 + pulse * 2);
        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR);
        glow.addColorStop(0, `${color}30`);
        glow.addColorStop(1, `${color}00`);
        ctx.beginPath();
        ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Rotating ring
        if (isHub || n.type === "node") {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = `${color}20`;
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 6]);
          ctx.lineDashOffset = isHub ? -(t * 0.5) : (t * 0.3);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Core circle
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${color}25`;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = isHub ? 2 : 1.5;
        ctx.stroke();

        // Inner dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        // Hub extra ring pulse
        if (isHub) {
          const ringR = n.radius * (3 + pulse * 5);
          ctx.beginPath();
          ctx.arc(n.x, n.y, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(14,165,233,${0.15 * (1 - pulse)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
