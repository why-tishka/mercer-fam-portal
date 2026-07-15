"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, {
    stiffness: 550,
    damping: 35,
    mass: 0.35,
  });

  const y = useSpring(mouseY, {
    stiffness: 550,
    damping: 35,
    mass: 0.35,
  });

  const [hover, setHover] = useState(false);

  useEffect(() => {
    function move(e: MouseEvent) {
      mouseX.set(e.clientX - 12);
      mouseY.set(e.clientY - 12);
    }

    function over(e: MouseEvent) {
      const el = e.target as HTMLElement;

      if (el.closest("[data-magnetic]")) {
        setHover(true);
      } else {
        setHover(false);
      }
    }

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <motion.div
      style={{
        x,
        y,
      }}
      animate={{
        width: hover ? 42 : 22,
        height: hover ? 42 : 22,
      }}
      transition={{
        duration: 0.18,
      }}
      className="
fixed
left-0
top-0

z-[9999]

pointer-events-none

rounded-full

border
border-red-500/70

bg-red-500/10

backdrop-blur-md

shadow-[0_0_25px_rgba(255,0,0,.45)]
"
    >
      <motion.div
        animate={{
          scale: hover ? 1.3 : 1,
        }}
        className="
absolute
inset-0

rounded-full

bg-red-500/20

blur-xl
"
      />
    </motion.div>
  );
}