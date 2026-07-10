"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import useParallax from "@/hooks/useParallax";
import useRainAmbience from "@/hooks/useRainAmbience";
import { stopAllAudio } from "@/lib/audio";

import Window from "./Window";
import Desk from "./Desk";
import Lamp from "./Lamp";
import Laptop from "./Laptop";
import Radio from "./Radio";
import Notebook from "./Notebook";
import Pen from "./Pen";
import Plant from "./Plant";
import AmbientParticles from "./AmbientParticles";
import Lightning from "./Lightning";
import Clock from "./Clock";

export default function Room() {
  const [zoomed, setZoomed] = useState(false);

  const [lampOn, setLampOn] = useState(true);

  const rain =
    useRainAmbience();

  const offset = useParallax();

  const enterTime =
    useRef(Date.now());

  const router = useRouter();

  return (
    <main
      className="
      relative
      flex
      h-screen
      w-screen
      items-center
      justify-center
      overflow-hidden
      bg-[#5F6679]
      "
    >
      {/* Room Background */}

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-b
        from-[#6E7587]
        via-[#70788A]
        to-[#494F61]
        "
      />

      {/* Darkness Overlay */}

      <motion.div
        animate={{
          opacity: lampOn ? 0 : 0.35,
        }}
        transition={{
          duration: 0.45,
        }}
        className="
        absolute
        inset-0
        z-20
        bg-[#07111F]
        pointer-events-none
        "
      />

      <motion.button
        whileHover={{
          x: -2,
        }}
        whileTap={{
          scale: 0.97,
        }}
        onClick={() => {

          stopAllAudio();

          router.push("/#experiments");

        }}
        className="
        absolute
        left-8
        top-8
        z-50

        flex
        items-center
        gap-2

        rounded-full

        border
        border-white/20

        bg-black/20

        px-5
        py-3

        text-white

        backdrop-blur-md

        transition
        hover:bg-black/30
        "
      >
        <ArrowLeft size={18} />
        Back to Lab
      </motion.button>

      {/* Room */}

      <div
        className="
        relative
        flex
        h-full
        w-full
        flex-col
        items-center
        justify-center
        "
      >

        <motion.div
          layout
          animate={{
            scale: zoomed ? 1.85 : 1,
            y: zoomed ? -40 : 0,
            x: offset.x,
          }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 18,
          }}
        >

          <Clock />

          <Window
            zoomed={zoomed}
            onZoom={() => {

              const next = !zoomed;

              const audio =
                new Audio("/sounds/window-open.mp3");

              audio.volume = .35;

              audio.play();

              setZoomed(next);

              if(next){

                  rain.fadeTo(.45);

                  rain.fadeWind(.12);

                  rain.startCars();

              }else{

                  rain.fadeTo(.18);

                  rain.fadeWind(0);

                  rain.stopCars();

              }

            }}
          />

        </motion.div>

        <AmbientParticles />

        <motion.div

            animate={{

                opacity: zoomed ? 0 : 1,

                y: zoomed ? 30 : 0,

                pointerEvents: zoomed
                  ? "none"
                  : "auto",

            }}

            transition={{

                duration:.35,

            }}

        >

            <Lamp
                on={lampOn}
                onToggle={() =>
                    setLampOn(!lampOn)
                }
            />

            <Laptop
                lampOn={lampOn}
            />

            <Notebook />

            <Pen />

            <Radio
                lampOn={lampOn}
            />

            <Plant />

            <Desk />

        </motion.div>

        <Lightning

          onFlash={()=>{

              rain.playThunder();

          }}

      />

      </div>
    </main>
  );
}