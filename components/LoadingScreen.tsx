"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const messages = [
  "Initializing Portal...",
  "Connecting Mercer Family...",
  "Loading Interface...",
  "Welcome.",
];

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 500),
      setTimeout(() => setStep(2), 1000),
      setTimeout(() => setStep(3), 1500),
      setTimeout(() => setVisible(false), 2300),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.7,
            },
          }}
          className="
            fixed
            inset-0
            z-[999]
            flex
            items-center
            justify-center
            overflow-hidden
            bg-[#050505]
          "
        >
          {/* Дым */}

          <motion.div
            animate={{
              x: [0, 60, -40, 0],
              y: [0, -30, 20, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
            }}
            className="
              absolute
              h-[900px]
              w-[900px]
              rounded-full
              bg-red-600/15
              blur-[2000px]
            "
          />

          <motion.div
            animate={{
              x: [0, -50, 40, 0],
              y: [0, 40, -20, 0],
              scale: [1.1, 1, 1.2],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
            }}
            className="
              absolute
              h-[900px]
              w-[900px]
              rounded-full
              bg-red-500/10
              blur-[2000px]
            "
          />

          {/* Контент */}

          <div className="relative z-10 flex flex-col items-center">

            <motion.div
              animate={{
                scale: [1, 1.04, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              <Image
                src="/logo.png"
                alt="Mercer"
                width={450}
                height={450}
                priority
                className="drop-shadow-[0_0_45px_rgba(255,0,0,.55)]"
              />
            </motion.div>

            <motion.h2
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
                mt-1
                text-3xl
                font-bold
                tracking-[0.35em]
                text-white
              "
            >
              ДОБРО ПОЖАЛОВАТЬ НА MERCER FAMILY PORTAL
            </motion.h2>

            <motion.p
              key={step}
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
              }}
              className="
                mt-4
                text-sm
                tracking-[0.25em]
                text-red-400
              "
            >
              {messages[step]}
            </motion.p>

            {/* Полоса */}

            <div
              className="
                relative
                mt-10
                h-[10px]
                w-72
                overflow-hidden
                rounded-full
                bg-red-950
              "
            >
              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: "100%",
                }}
                transition={{
                  duration: 2,
                  ease: "easeInOut",
                }}
                className="
                  h-full
                  rounded-full
                  bg-gradient-to-r
                  from-red-500
                  via-red-400
                  to-red-600
                  shadow-[0_0_25px_rgba(255,0,0,.6)]
                "
              />
            </div>

         
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}