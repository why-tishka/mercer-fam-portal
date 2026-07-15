"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useModal } from "@/components/modal/context";
import { ModalType } from "@/components/modal/types";

type Props = {
  title: string;
  modal: ModalType;
  icon: React.ReactNode;
};

export default function FormCard({
  title,
  modal,
  icon,
}: Props) {
  const { open } = useModal();

  return (
    <motion.div
    data-magnetic
      whileHover={{
        y: -14,
        scale: 1.02,
      }}
      transition={{
        duration: 0.18,
      }}
      onClick={() => open(modal)}
      className="
      group
      relative

      h-[340px]
      w-[260px]

      cursor-pointer
      overflow-hidden
      rounded-[28px]

      border
      border border-white/20
shadow-[inset_0_1px_0_rgba(255,255,255,.15)]
      bg-white/[0.06]
      backdrop-blur-3xl

      shadow-[0_15px_60px_rgba(0,0,0,.45)]

      transition-all
      duration-300

      hover:border-red-500/40
      hover:shadow-[0_25px_90px_rgba(255,0,0,.18)]
      "
    >
      {/* Красное свечение */}

      <div
        className="
        absolute
        -right-16
        -top-16

        h-52
        w-52

        rounded-full

        bg-red-600/15

        blur-[150px]

        opacity-0

        transition-all
        duration-500

        group-hover:opacity-100
        "
      />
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
      {/* Верхний блик */}

      <div
        className="
        absolute
        left-0
        top-0

        h-24
        w-full

        bg-gradient-to-b
        from-red/20
        via-red/5
        to-transparent
        "
      />

      

      {/* Premium Shine */}

<div
className="
pointer-events-none
absolute
inset-0
overflow-hidden
rounded-[20px]
"

>

<div
className="
shine

absolute

top-[-20%]
left-[-35%]

h-[170%]
w-[10%]

rotate-[23deg]

rounded-full

bg-white

opacity-0

blur-[20px]
"
/>

<div
className="
shine-red

absolute

top-[-20%]
left-[-45%]

h-[170%]
w-[16%]

rotate-[23deg]

rounded-full

bg-red-500/20

opacity-0

blur-[70px]
"
/>

</div>

      {/* Контент */}

<div
  className="
    relative
    z-10

    flex
    h-full
    flex-col

    items-center
    justify-center

    text-center

    p-8
  "
>
  {/* Иконка */}
  <div
    className="
      flex
      h-20
      w-20

      items-center
      justify-center

      rounded-2xl

      text-red-500
    "
  >
    {icon}
  </div>

  {/* Заголовок */}
  <h3
    className="
      mt-8
      text-2xl
      font-bold
      leading-tight
      text-white
    "
  >
    {title}
  </h3>

  {/* Описание */}
  <p
    className="
      mt-4
      max-w-[170px]
      text-sm
      leading-6
      text-gray-400
    "
  >
    Нажмите для открытия формы.
  </p>

  {/* Стрелка */}

            <ArrowUpRight
              size={22}
              className="
              translate-x-3

              opacity-1

              text-red-400

              transition-all
              duration-300

              group-hover:translate-x-0
              group-hover:opacity-100
              "
            
          />
       
</div>
      
      
    </motion.div>
    
  );
}