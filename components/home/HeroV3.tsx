"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Logo from "@/components/Logo";
import LightStreaks from "@/components/LightStreaks";






export default function HeroV3() {
  const mouseX = useMotionValue(0);
const mouseY = useMotionValue(0);

const rotateX = useSpring(mouseY, {
  stiffness: 120,
  damping: 20,
});

const rotateY = useSpring(mouseX, {
  stiffness: 120,
  damping: 20,
});

function handleMouseMove(
  e: React.MouseEvent<HTMLDivElement>
) {
  const rect = e.currentTarget.getBoundingClientRect();

  const x =
    (e.clientX - rect.left) / rect.width;

  const y =
    (e.clientY - rect.top) / rect.height;

  mouseX.set((x - 0.5) * 12);

  mouseY.set(-(y - 0.5) * 12);
}
  return (
    <section
    onMouseMove={handleMouseMove}
      className="
      
      flex
      min-h-[1000px]
      items-center
      justify-center
      
      bg-[#070707]
      
      "
    >
      {/* Глубина */}

      <div
        className="
        absolute
        inset-1
        bg-[radial-gradient(circle_at_center,rgba(255,0,0,.08),transparent_70%)]
        "
      />

      {/* Левое свечение */}

      <motion.div
        animate={{
          x: [0, 60, -20, 0],
          y: [0, -20, 40, 0],
          opacity: [0.22, 0.34, 0.22],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        -left-60
        top-20
        h-[70px]
        w-[70px]
        rounded-full
        bg-red-600/20
        blur-[2000px]
        "
      />

      {/* Правое свечение */}

      <motion.div
        animate={{
          x: [0, -60, 20, 0],
          y: [0, 30, -40, 0],
          opacity: [0.18, 0.3, 0.18],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        absolute
        -right-60
        bottom-10
        h-[65px]
        w-[65px]
        rounded-full
        bg-red-500/20
        blur-[2000px]
        "
      />
      
<LightStreaks />



      {/* Центральный контейнер */}

<div
  className="
  relative
  z-20

  mx-auto

  w-full
  max-w-[1800px]

  px-10

  pt-28
  pb-20

  flex
  flex-col
  items-center

  text-center
  "
>

        {/* Лучи */}

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
            absolute
            h-[70px]
            w-[70px]
            rounded-full
            opacity-40
            "
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(255,0,0,.18) 25deg, transparent 70deg, rgba(255,0,0,.10) 120deg, transparent 180deg, rgba(255,0,0,.16) 250deg, transparent 360deg)",
              filter: "blur(700px)",
            }}
          />

        </div>

        {/* Логотип */}

        <motion.div
  style={{
    rotateX,
    rotateY,
    transformPerspective: 500,
  }}
>
  <Logo />
</motion.div>
<div
  className="
    relative
    flex
    items-center
    justify-center
    isolate
  "
></div>
<motion.div
  animate={{
    x: [0, 20, -20, 0],
    y: [0, -10, 20, 0],
    scale: [2, 2.15, 2],
    opacity: [0.20, 0.5, 0.20],
  }}
  transition={{
    duration: 20,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="
    absolute
    h-[500px]
    w-[40px]
    rounded-full
    bg-red-600
    blur-[2000px]
    pointer-events-none
  "
/>

<motion.div
  animate={{
    x: [0, -50, 20, 0],
    y: [0, 25, -10, 0],
    scale: [1.1, 1, 1.15],
    opacity: [0.1, 0.22, 0.1],
  }}
  transition={{
    duration: 24,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="
    absolute
    h-[700px]
    w-[700px]
    rounded-full
    bg-red-400
    blur-[5000px]
    pointer-events-none
  "
/>
<motion.div
initial={{
opacity:0,
y:20
}}
animate={{
opacity:1,
y:0
}}
transition={{
delay:.3
}}

/>

                {/* Заголовок */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.25,
            duration: 0.8,
          }}
          className="
          mt-10
          max-w-6xl
          text-6xl
          font-black
          uppercase
          tracking-[0.20em]
          text-white
          md:text-7x1
          "
        >
          MERCER
        </motion.h1>

    

        {/* Подзаголовок */}

        <motion.p
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.45,
            duration: 0.8,
          }}
          className="
          mt-10
          max-w-4xl
          text-lg
          leading-9
          text-gray-300
          md:text-xl
          "
        >
           Портал семьи
          <span className="text-red-400 font-semibold">
            {" "}MERCER{" "}
          </span>

          для оформления заявлений, анкет, жалоб.
        </motion.p>

        
                {/* Статистика */}

        <motion.div
  initial={{
    opacity: 0,
    y: 30,
  }}
  whileInView={{
    opacity: 1,
    y: 0,
  }}
  viewport={{
    once: true,
  }}
  transition={{
    duration: 0.7,
    ease: "easeOut",
  }}
  className="
    mt-16
    grid
    w-full
    grid-cols-1
    md:grid-cols-3
    gap-10
  "
>
<div
  className="
    absolute

    -top-10
    -right-10

    h-40
    w-40

    rounded-full

    bg-red-600/10

    blur-[80px]

    opacity-0

    transition-all
    duration-300

    group-hover:opacity-100
  "
/>
          <Stat
    value="24/7"
    label="Портал онлайн"
  />

  <Stat
    value="5+"
    label="Форм заявок"
  />

  <Stat
    value="100%"
    label="Безопасность"
  />
</motion.div>
        
<div
  className="
  
  absolute
  bottom-8
  left-1/2
  -translate-x-1/2
  z-30

  flex
  items-center
  gap-2

  text-sm
  tracking-[0.25em]
  text-gray-500
  "
>

</div>
      </div>




    </section>
  );
}

type StatProps = {
  value: string;
  label: string;
};

function Stat({ value, label }: StatProps) {
  return (
    <motion.div
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        relative

        overflow-hidden

        rounded-[28px]

        border
        border-white/15

        bg-red/[0.05]

        backdrop-blur-[25px]

        px-10
        py-10

        shadow-[0_15px_40px_rgba(0,0,0,.35)]
        shadow-[inset_0_1px_0_rgba(255,255,255,.12)]

        transition-all
        duration-300

        hover:border-red-500/40
        hover:shadow-[0_20px_60px_rgba(255,0,0,.18)]
      "
    >
      {/* Стеклянный блик */}
      <div
        className="
          absolute
          inset-0

          rounded-[28px]

          bg-gradient-to-br
          from-red/10
          via-red/[0.03]
          to-transparent

          pointer-events-none
        "
      />

      {/* Красное свечение */}
      <div
        className="
          absolute

          -top-10
          -right-10

          h-40
          w-40

          rounded-full

          bg-red-500/15

          blur-[90px]

          opacity-0

          transition-all
          duration-300

          group-hover:opacity-100
        "
      />

      {/* Внутреннее стекло */}
      <div
        className="
          absolute
          inset-0

          rounded-[28px]

          border
          border-white/5

          pointer-events-none
        "
      />

      {/* Контент */}
      <div className="relative z-10">
        <h3
          className="
            text-5xl
            font-black
            tracking-tight
            text-white
          "
        >
          {value}
        </h3>

        <p
          className="
            mt-4

            text-sm

            uppercase

            tracking-[0.18em]

            text-red-400
          "
        >
          {label}
        </p>
      </div>
    </motion.div>
  );
}