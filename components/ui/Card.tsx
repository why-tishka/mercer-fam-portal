"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({
  children,
  className,
}: CardProps) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale:1.03,
      }}
      transition={{
        duration: 0.2,
      }}
      className={clsx(
        `
        rounded-3xl
        border
        border-red-900/40
        bg-white/[0.06]
        backdrop-blur-xl
        p-6
        shadow-[0_0_40px_rgba(255,0,0,.08)]
        transition-all
        duration-300
        hover:border-red-800/40
        hover:shadow-[0_0_55px_rgba(255,0,0,.22)]
      `,
        className
      )}
    >
      {children}
    </motion.div>
  );
}