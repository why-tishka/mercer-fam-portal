"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

type Props = {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
};

export default function Modal({
  open,
  title,
  children,
  onClose,
}: Props) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xl"
          />

          {/* Modal */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 20,
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="
              fixed
              left-1/2
              top-1/2
              z-50
              w-[100%]
              max-w-2xl
              max-h-[100vh]
              -translate-x-1/2
              -translate-y-1/2
              overflow-hidden
              rounded-2xl
              border
              border-red-500/20
              bg-[#0a0a0a]/90
              backdrop-blur-3xl
              backdrop-saturate-150
              shadow-[0_25px_60px_rgba(0,0,0,.55)]
            "
          >
            {/* Красное свечение */}
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                rounded-3xl
                opacity-[0.045]
                mix-blend-soft-light
              "
              style={{
                backgroundImage: "url('/noise.svg')",
                backgroundSize: "220px",
              }}
            />
            <div
              className="
                absolute
                -right-40
                -top-40
                h-96
                w-96
                rounded-full
                bg-red-600/15
                blur-[140px]
              "
              
            />
              <div
                className="
                pointer-events-none
                absolute
                inset-0
               rounded-3xl
                shadow-[inset_0_0_80px_rgba(255,0,0,.05)]
                "
              />
            {/* Верхняя красная линия */}

            <div
              className="
                absolute
                top-0
                left-0
                right-0
                h-[1px]
                bg-gradient-to-r
                from-transparent
                via-red-500
                to-transparent
              "
            />

            {/* Header */}

            <div
              className="
                sticky
                top-0
                z-20
                flex
                items-center
                justify-between
                border-b
                border-red-500/20
                bg-[#0d0d0d]/80
                px-8
                py-6
                backdrop-blur-xl
              "
            >
              <h2 className="text-2xl font-bold tracking-wide text-white">
                {title}
              </h2>

              <button
                onClick={onClose}
                className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-white/5
              transition-all
              duration-300
              hover:rotate-90
              hover:border-red-500/40
              hover:bg-red-500/10
              "
              >
                <X size={22} strokeWidth={2.5}/>
              </button>
            </div>

            {/* Content */}

            <div
              className="
                max-h-[75vh]
                overflow-y-auto
                px-8
              pb-8
              pt-6
              "
            >
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}