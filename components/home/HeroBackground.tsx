"use client";

import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <>
      {/* Base */}

      <div className="absolute inset-0 bg-[#060606]" />

      {/* Grid */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.05]
        [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)]
        [background-size:70px_70px]
      "
      />

      {/* Center Light */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        left-1/2
        top-[-420px]
        h-[1100px]
        w-[1100px]
        -translate-x-1/2
        rounded-full
        bg-red-600/15
        blur-[2000px]
      "
      />

      {/* Smoke Left */}

      <motion.div
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -30, 50, 0],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        -left-72
        top-20
        h-[850px]
        w-[850px]
        rounded-full
        bg-red-700/10
        blur-[2000px]
      "
      />

      {/* Smoke Right */}

      <motion.div
        animate={{
          x: [0, -70, 60, 0],
          y: [0, 50, -40, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        -right-72
        bottom-[-150px]
        h-[900px]
        w-[900px]
        rounded-full
        bg-red-600/10
        blur-[2000px]
      "
      />

      {/* Extra Smoke */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="
        absolute
        left-1/2
        top-1/2
        h-[700px]
        w-[700px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-red-500
        blur-[2000px]
      "
      />

      {/* Bottom Fade */}

      <div
        className="
        absolute
        inset-x-0
        bottom-0
        h-64
        bg-gradient-to-t
        from-[#050505]
        to-transparent
      "
      />
    </>
  );
}