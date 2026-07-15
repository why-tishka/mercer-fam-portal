"use client";

import Image from "next/image";
import { motion, useSpring } from "framer-motion";

export default function Logo() {
  const rotateX = useSpring(0, {
    stiffness: 140,
    damping: 18,
  });

  const rotateY = useSpring(0, {
    stiffness: 140,
    damping: 18,
  });

  function handleMove(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    rotateY.set((x - rect.width / 2) / 18);

    rotateX.set(-(y - rect.height / 2) / 18);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      initial={{
        opacity: 0,
        scale: 0.7,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0],
      }}
      transition={{
        opacity: {
          duration: 0.8,
        },
        scale: {
          duration: 0.8,
        },
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="
      relative
      mx-auto
      w-fit
      select-none
      "
    >
      {/* Большое красное свечение */}

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        left-1/2
        top-1/2
        h-[50px]
        w-[50px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-red-600/25
        blur-[2000px]
        "
      />

      {/* Маленькое внутреннее свечение */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        inset-0
        rounded-full
        bg-red-500/15
        blur-[2000px]
        "
      />

      

      {/* Логотип */}

      <motion.div
        
        transition={{
          type: "spring",
          stiffness: 260,
        }}
      >
        <Image
          src="/logo.png"
          alt="Mercer"
          width={450}
          height={450}
          priority
          className="
          relative
          z-20
          select-none
          drop-shadow-[0_0_50px_rgba(255,0,0,.5)]
          "
          draggable={false}
        />
      </motion.div>
    </motion.div>
  );
}