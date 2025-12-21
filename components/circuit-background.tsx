"use client"

import { motion } from "framer-motion"

export default function CircuitBackground() {
  // S-shaped circuit path with nodes
  const sPath =
    "M 250 80 C 180 80, 120 140, 120 200 C 120 280, 200 320, 280 320 C 360 320, 380 380, 380 440 C 380 520, 320 580, 250 580"

  // Node positions along the S-path
  const nodes = [
    { cx: 250, cy: 80 },
    { cx: 120, cy: 200 },
    { cx: 280, cy: 320 },
    { cx: 380, cy: 440 },
    { cx: 250, cy: 580 },
    { cx: 180, cy: 140 },
  ]

  // Additional circuit traces
  const circuitTraces = [
    "M 120 200 L 60 200 L 60 280 L 100 280",
    "M 380 440 L 440 440 L 440 360 L 400 360",
    "M 250 80 L 250 40 L 180 40",
    "M 250 580 L 250 620 L 320 620",
    "M 280 320 L 340 320 L 340 280",
    "M 180 140 L 140 100 L 100 100",
  ]

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Deep navy gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F1C] via-[#0D1425] to-[#0F172A]" />

      {/* Radial glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(91,141,239,0.15)_0%,transparent_70%)]" />

      {/* SVG Circuit Illustration */}
      <svg
        viewBox="0 0 500 660"
        className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[800px] md:w-[800px] md:h-[1000px] opacity-60"
        fill="none"
      >
        <defs>
          {/* Gradient for the main path */}
          <linearGradient id="sGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4B4A94" />
            <stop offset="50%" stopColor="#5B8DEF" />
            <stop offset="100%" stopColor="#22B8CF" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Electric current gradient - softened */}
          <linearGradient id="electricGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="40%" stopColor="rgba(34, 184, 207, 0.4)" />
            <stop offset="50%" stopColor="rgba(255, 255, 255, 0.6)" />
            <stop offset="60%" stopColor="rgba(34, 184, 207, 0.4)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        {/* Background circuit traces */}
        {circuitTraces.map((d, i) => (
          <motion.path
            key={`trace-${i}`}
            d={d}
            stroke="url(#sGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity={0.3}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: i * 0.2, ease: "easeInOut" }}
          />
        ))}

        {/* Main S-shaped path (static) */}
        <motion.path
          d={sPath}
          stroke="url(#sGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          opacity={0.4}
          animate={{
            strokeWidth: [8, 9, 8],
            opacity: [0.4, 0.5, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        {/* Animated electric current along the S-path */}
        <motion.path
          d={sPath}
          stroke="url(#electricGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          filter="url(#glow)"
          initial={{ pathLength: 0, pathOffset: 0 }}
          animate={{
            pathLength: [0, 0.3, 0.3, 0],
            pathOffset: [0, 0, 0.7, 1],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />

        {/* Secondary current (opposite direction) */}
        <motion.path
          d={sPath}
          stroke="url(#electricGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          filter="url(#glow)"
          initial={{ pathLength: 0, pathOffset: 1 }}
          animate={{
            pathLength: [0, 0.2, 0.2, 0],
            pathOffset: [1, 1, 0.3, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: 1.5,
          }}
        />

        {/* Circuit nodes with pulse animation */}
        {nodes.map((node, i) => (
          <g key={`node-${i}`}>
            {/* Outer glow ring */}
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={20}
              fill="none"
              stroke="#22B8CF"
              strokeWidth="1"
              opacity={0.3}
              animate={{
                r: [20, 28, 20],
                opacity: [0.3, 0.1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.4,
                ease: "easeInOut",
              }}
            />
            {/* Main node */}
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={12}
              fill={`url(#sGradient)`}
              filter="url(#glow)"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.4,
                ease: "easeInOut",
              }}
            />
            {/* Inner bright core */}
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={5}
              fill="#ffffff"
              opacity={0.8}
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.3,
                ease: "easeInOut",
              }}
            />
          </g>
        ))}

        {/* Small connecting dots on traces */}
        {[
          { cx: 60, cy: 240 },
          { cx: 440, cy: 400 },
          { cx: 215, cy: 40 },
          { cx: 285, cy: 620 },
          { cx: 340, cy: 300 },
          { cx: 120, cy: 100 },
        ].map((dot, i) => (
          <motion.circle
            key={`dot-${i}`}
            cx={dot.cx}
            cy={dot.cy}
            r={4}
            fill="#22B8CF"
            opacity={0.6}
            animate={{
              opacity: [0.4, 0.9, 0.4],
            }}
            transition={{
              duration: 1.8,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.25,
            }}
          />
        ))}
      </svg>

      {/* Additional ambient particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 rounded-full bg-[#22B8CF]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    </div>
  )
}
