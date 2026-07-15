"use client";

import { motion } from "framer-motion";

const lines = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${5 + i * 7}%`,
  delay: i * 0.7,
}));
export default function LightStreaks() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {lines.map((line) => (
        <motion.div
          key={line.id}
          initial={{
            y: "150%",
            opacity: 0,
          }}
          animate={{
            y: "-100%",
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
            delay: line.delay,
          }}
          className="absolute"
          style={{
            left: line.left,
          }}
        >
          <div
            className="
              h-[500px]
              w-[4px]
              rotate-[40deg]
              rounded-full
              bg-gradient-to-t
              from-transparent
              via-red-500
              to-transparent
              blur-[2px]
            "
          />
        </motion.div>
      ))}

    </div>
  );
}