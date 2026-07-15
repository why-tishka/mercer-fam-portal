"use client";

import { motion } from "framer-motion";

import HeroV3 from "@/components/home/HeroV3";

import LoadingScreen from "@/components/LoadingScreen";
import Cursor from "@/components/Cursor";

import FormCard from "@/components/FormCard";

import {
  Shield,
  Plane,
  Users,
  Crown,
  ScrollText,
} from "lucide-react";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      
      <Cursor />
      

    <main
  className="
  relative
  overflow-hidden
  min-h-screen

  bg-[#060606]
  "
>
        <HeroV3 />
<div
className="
absolute

left-1/2
top-[72vh]

-translate-x-1/2

h-[9px]
w-[160px]

rounded-full

bg-red-600/8

blur-[2000px]

pointer-events-none
"
/>
<div
className="
absolute

left-1/2
top-[72vh]

-translate-x-1/2

h-[160px]
w-[160px]

rounded-full

bg-red-600/8

blur-[2000px]

pointer-events-none
"
/>
        

<section
className="
relative
z-30
-mt-64
pb-56
"
>
        
          <div
            className="
            mx-auto

            max-w-[1900px]

            px-16
            "
          >
            {/* Заголовок */}

            <div className="-translate-y-8 mb-10 text-center">

              

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: .15,
                  duration: .8,
                }}
                className="
text-center
text-lg
leading-8
text-white/70
"
              >
                Выберите нужную форму для подачи заявления.
              </motion.p>

            </div>

            {/* КАРТОЧКИ */}

            <div className="w-full">
             <div
className="
flex
justify-center
items-stretch
gap-8
flex-wrap
pb-6
"
>
                <FormCard
                  title="Жалоба на члена семьи"
                  modal="complaint"
                  icon={<Shield size={50} />}
                />

                <FormCard
                  title="Отпуск"
                  modal="vacation"
                  icon={<Plane size={50} />}
                />

                <FormCard
                  title="Анкета в FARM DEP"
                  modal="fatm"
                  icon={<Users size={50} />}
                />

                <FormCard
                  title="Анкета в VZP"
                  modal="vzp"
                  icon={<ScrollText size={50} />}
                />

                <FormCard
                  title="Отчет для MAIN"
                  modal="main"
                  icon={<Crown size={50} />}
                />
              </div>
            </div>

          </div>
          <div
  className="
  absolute

  -bottom-[520px]
  left-1/2
  -translate-x-1/2

  w-[1500px]
  h-[2000px]

  rounded-full

  bg-red-600/10

  blur-[2000px]

  pointer-events-none
  "
/>

<div
  className="
  absolute

  bottom-[-250px]
  left-0
  right-0

  h-[450px]

  bg-gradient-to-b
  from-transparent
  via-[#060606]/40
  to-[#060606]

  pointer-events-none
  "
/>
        </section>
        <div className="h-20"></div>
        <footer
className="
relative
mt-36

border-t
border-white/10

py-8

text-center
"
>

<p

className="
text-sm
tracking-[0.4em]
text-gray-500
"
>

<span className="text-red-500">
{"</>"}
</span>

{" "}by{" "}

<span className="text-white">
Tishka
</span>

<span className="
ml-2
text-red-500
animate-pulse
">
♥
</span>


</p>

</footer>
      </main>
    </>
  );
}