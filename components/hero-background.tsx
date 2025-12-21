"use client"

import { motion } from "framer-motion"

export default function HeroBackground() {
  // The logo image is used as a mask, so effects only appear INSIDE the logo shape
  const logoUrl = "/images/sinapstek-20logo.png"

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Deep navy gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F1C] via-[#0D1425] to-[#0F172A]" />

      {/* Radial glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(91,141,239,0.1)_0%,transparent_60%)]" />

      {/* Main Masked Logo Container - centered right - reduced size for better fit */}
      <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[450px] h-[540px] md:w-[550px] md:h-[660px] lg:w-[650px] lg:h-[780px]">
        {/* Layer 0: Very subtle outline of logo for context */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url(${logoUrl})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Masked Container - everything inside uses logo as mask */}
        <div
          className="absolute inset-0"
          style={{
            maskImage: `url(${logoUrl})`,
            maskSize: "contain",
            maskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskImage: `url(${logoUrl})`,
            WebkitMaskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
          }}
        >
          {/* Layer 1: Circuit Board Texture - dark base with grid pattern */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%)
              `,
            }}
          />

          {/* Layer 1b: Dot grid pattern */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage: `
                radial-gradient(circle at 3px 3px, rgba(34, 184, 207, 0.5) 1.5px, transparent 1.5px),
                radial-gradient(circle at 15px 15px, rgba(75, 74, 148, 0.4) 1px, transparent 1px)
              `,
              backgroundSize: "24px 24px, 32px 32px",
            }}
          />

          {/* Layer 1c: Fine circuit lines */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(0deg, rgba(34, 184, 207, 0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34, 184, 207, 0.2) 1px, transparent 1px)
              `,
              backgroundSize: "48px 48px",
            }}
          />

          {/* Layer 2: The Animated Light Beam - Soft Radial Glow */}
          <motion.div
            className="absolute inset-y-0 w-[400px]"
            style={{
              background: `radial-gradient(
                circle at center,
                rgba(34, 184, 207, 0.15) 0%,
                rgba(34, 184, 207, 0.05) 50%,
                transparent 70%
              )`,
              filter: "blur(20px)",
            }}
            animate={{
              left: ["-400px", "calc(100% + 400px)"],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />

          {/* Layer 2b: Secondary subtle pulse following the glow */}
          <motion.div
            className="absolute inset-0 bg-[#22B8CF]"
            style={{
              mixBlendMode: "overlay",
            }}
            animate={{
              opacity: [0, 0.1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              times: [0, 0.5, 1],
            }}
          />
        </div>

        {/* Outer glow around the logo shape */}
        <div
          className="absolute inset-0 opacity-20 blur-xl"
          style={{
            backgroundImage: `url(${logoUrl})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
      </div>

      {/* Ambient floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 rounded-full bg-[#22B8CF]"
            style={{
              left: `${30 + Math.random() * 50}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1.2, 0],
            }}
            transition={{
              duration: 2.5 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    </div>
  )
}
