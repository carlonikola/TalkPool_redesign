"use client";

import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface Node {
  x: number;
  y: number;
  label: string;
  type: "hub" | "node" | "edge";
}

interface Edge {
  from: number;
  to: number;
  delay: number;
}

const NODES: Node[] = [
  { x: 0.5, y: 0.5, label: "Core", type: "hub" },
  { x: 0.2, y: 0.25, label: "EU-W", type: "node" },
  { x: 0.8, y: 0.25, label: "EU-E", type: "node" },
  { x: 0.15, y: 0.65, label: "IoT", type: "node" },
  { x: 0.85, y: 0.65, label: "5G", type: "node" },
  { x: 0.5, y: 0.1, label: "NL", type: "edge" },
  { x: 0.35, y: 0.8, label: "DE", type: "edge" },
  { x: 0.65, y: 0.8, label: "CH", type: "edge" },
];

const EDGES: Edge[] = [
  { from: 0, to: 1, delay: 0 },
  { from: 0, to: 2, delay: 8 },
  { from: 0, to: 3, delay: 15 },
  { from: 0, to: 4, delay: 22 },
  { from: 1, to: 5, delay: 30 },
  { from: 2, to: 5, delay: 35 },
  { from: 3, to: 6, delay: 40 },
  { from: 4, to: 7, delay: 45 },
  { from: 1, to: 3, delay: 55 },
  { from: 2, to: 4, delay: 60 },
];

export function NetworkAnimation() {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const nodeRadius = Math.min(width, height) * 0.025;
  const hubRadius = Math.min(width, height) * 0.04;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ background: "transparent" }}
    >
      <defs>
        <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <filter id="blur-sm">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <filter id="blur-md">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id="edge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0" />
          <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Grid dots */}
      {Array.from({ length: 12 }, (_, i) =>
        Array.from({ length: 8 }, (_, j) => {
          const dotFrame = frame - (i * 8 + j) * 2;
          const opacity = interpolate(dotFrame, [0, 30, 90, 120], [0, 0.3, 0.15, 0.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <circle
              key={`dot-${i}-${j}`}
              cx={(i / 11) * width}
              cy={(j / 7) * height}
              r="1.5"
              fill="#0ea5e9"
              opacity={opacity}
            />
          );
        })
      )}

      {/* Edges */}
      {EDGES.map((edge, i) => {
        const fromNode = NODES[edge.from];
        const toNode = NODES[edge.to];
        const x1 = fromNode.x * width;
        const y1 = fromNode.y * height;
        const x2 = toNode.x * width;
        const y2 = toNode.y * height;
        const edgeFrame = frame - edge.delay;
        const progress = spring({
          frame: edgeFrame,
          fps,
          config: { damping: 60, stiffness: 80, mass: 1 },
        });
        const clampedProgress = Math.min(1, Math.max(0, progress));
        const currentX2 = x1 + (x2 - x1) * clampedProgress;
        const currentY2 = y1 + (y2 - y1) * clampedProgress;

        const pulseProgress = interpolate(
          (frame - edge.delay - 20) % 120,
          [0, 60, 120],
          [0, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <g key={`edge-${i}`}>
            <line
              x1={x1} y1={y1}
              x2={currentX2} y2={currentY2}
              stroke="rgba(14,165,233,0.2)"
              strokeWidth="1"
            />
            <line
              x1={x1} y1={y1}
              x2={currentX2} y2={currentY2}
              stroke="#22d3ee"
              strokeWidth="1.5"
              strokeDasharray="6 4"
              strokeDashoffset={-frame * 2}
              opacity={clampedProgress * 0.6}
            />
            {clampedProgress > 0.9 && (
              <circle
                cx={x1 + (x2 - x1) * pulseProgress}
                cy={y1 + (y2 - y1) * pulseProgress}
                r="3"
                fill="#22d3ee"
                opacity={0.9}
                filter="url(#blur-sm)"
              />
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {NODES.map((node, i) => {
        const nodeFrame = frame - i * 6;
        const scale = spring({
          frame: nodeFrame,
          fps,
          config: { damping: 12, stiffness: 200, mass: 0.5 },
        });
        const cx = node.x * width;
        const cy = node.y * height;
        const r = node.type === "hub" ? hubRadius : node.type === "node" ? nodeRadius * 1.2 : nodeRadius;
        const glowR = r * 4;
        const pulseScale = 1 + Math.sin(frame * 0.08 + i) * 0.04;

        return (
          <g key={`node-${i}`} transform={`translate(${cx}, ${cy}) scale(${scale})`}>
            {/* Outer glow */}
            <circle
              r={glowR * pulseScale}
              fill={node.type === "hub" ? "url(#hub-glow)" : "url(#node-glow)"}
              filter="url(#blur-md)"
              opacity={0.5}
            />
            {/* Ring */}
            <circle
              r={r * 1.6}
              fill="none"
              stroke={node.type === "hub" ? "#0ea5e9" : "#22d3ee"}
              strokeWidth="0.5"
              opacity={0.3}
              strokeDasharray={`${r * 0.4} ${r * 0.8}`}
              transform={`rotate(${frame * (node.type === "hub" ? 0.5 : -0.3)})`}
            />
            {/* Core circle */}
            <circle
              r={r}
              fill={node.type === "hub" ? "rgba(14,165,233,0.25)" : "rgba(34,211,238,0.15)"}
              stroke={node.type === "hub" ? "#0ea5e9" : "#22d3ee"}
              strokeWidth={node.type === "hub" ? "2" : "1.5"}
            />
            {/* Inner dot */}
            <circle
              r={r * 0.3}
              fill={node.type === "hub" ? "#0ea5e9" : "#22d3ee"}
            />
            {/* Label */}
            <text
              y={r + 14}
              textAnchor="middle"
              fill="rgba(148,163,184,0.7)"
              fontSize={Math.min(width, height) * 0.02}
              fontFamily="system-ui"
              fontWeight="500"
              letterSpacing="0.05em"
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
