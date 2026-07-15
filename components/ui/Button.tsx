"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { Loader2 } from "lucide-react";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  onClick,
  type = "button",
  disabled,
  loading,
  variant = "primary",
}: Props) {
  return (
    <motion.button
    data-magnetic
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      whileHover={{
        
        y: -2,
      }}
      whileTap={{
        scale: 0.97,
      }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 18,
      }}
      className={clsx(
        `
        group
        relative

        transform-gpu
will-change-transform

        flex
        w-full
        items-center
        justify-center
        overflow-hidden
        rounded-2xl
        px-7
        py-4
        font-semibold
        text-white
        transition-all
        duration-500
        disabled:pointer-events-none
        disabled:opacity-60
        `,
        variant === "primary"
          ? `
            border
            border-red-500/30
            bg-gradient-to-br
            from-red-600
            via-red-700
            to-red-800
            shadow-[0_10px_35px_rgba(255,0,0,.25)]
            hover:border-red-400
            hover:shadow-[0_20px_60px_rgba(255,0,0,.45)]
          `
          : `
            border
            border-white/10
            bg-white/[0.05]
            backdrop-blur-2xl
            hover:border-red-500/30
          `
      )}
    >
      {/* Glass Noise */}

      <div
        className="
        pointer-events-none
        absolute
        inset-0
        opacity-[0.05]
        mix-blend-soft-light
        "
        style={{
          backgroundImage: "url('/noise.svg')",
          backgroundSize: "220px",
        }}
      />

      {/* Внутренняя рамка */}

      <div
        className="
        pointer-events-none
        absolute
        inset-[1px]
        rounded-[15px]
        border
        border-white/10
        "
      />

      {/* Блик */}

      <span
        className="
        absolute
        inset-0
        -translate-x-full
        bg-gradient-to-r
        from-transparent
        via-white/30
        to-transparent
        transition-transform
        duration-1000
        group-hover:translate-x-full
        "
      />

      {/* Контент */}

      <span
        className="
        relative
        z-10
        flex
        items-center
        gap-4
        "
      >
        {loading && (
          <Loader2
            size={18}
            className="animate-spin"
          />
        )}

        {loading ? "Отправка заявки..." : children}
      </span>
    </motion.button>
  );
}