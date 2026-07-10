"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import useParallax from "@/hooks/useParallax";

import Sky from "./Sky";
import Stars from "./Stars";
import City from "./City";
import Rain from "./Rain";
import GlassReflection from "./GlassReflection";
import Fog from "./Fog";
import Clouds from "./Clouds";
import Moon from "./Moon";
import PassingLight from "./PassingLight";
import GlassDroplets from "./GlassDroplets";
import BreatheButton from "./BreatheButton";
import GlassPane from "./GlassPane";

type Props={

    zoomed:boolean;

    onZoom:()=>void;

}

export default function Window({

    zoomed,

    onZoom,

}:Props){

    const [fogAmount, setFogAmount] = useState(0);

  return (

      <motion.div

        whileHover={{
            scale: zoomed ? 1 : 1.02,
        }}

        whileTap={{
            scale: .99,
        }}

        animate={{
            borderColor: zoomed
                ? "rgba(236,231,220,.35)"
                : "rgba(236,231,220,1)",
        }}

        transition={{
            borderColor:{
                duration:.45,
            }
        }}

        onClick={onZoom}

        className="
        relative

        mb-16

        h-[420px]
        w-[700px]

        cursor-pointer

        overflow-hidden

        rounded-xl

        border-[10px]

        shadow-[0_30px_80px_rgba(0,0,0,.35)]
        "

    >

        <Sky />

        <Stars />

        <Moon />

        <Clouds />

        <City />

        <PassingLight />

        <Fog />

        <Rain />

        <GlassDroplets 
        
            zoomed={zoomed}

        />

        <motion.div

            animate={{

                opacity:

                    zoomed

                    ?0

                    :fogAmount,

                backdropFilter:

                    zoomed

                    ?"blur(0px)"

                    :"blur(5px)",

            }}

            transition={{

                duration:.45,

            }}

            className="
            absolute
            inset-0

            bg-white/30

            backdrop-blur-[5px]

            pointer-events-none
            "

        />

        <GlassReflection 
        
            zoomed={zoomed}

        />

        {/* Window Cross */}

        <motion.div

            animate={{

                opacity: zoomed ? 0 : 1,

            }}

            transition={{

                duration:.45,

                ease:"easeInOut",

            }}

        >

            {/* Vertical */}

            <div

                className="
                absolute

                left-1/2
                top-0

                h-full

                w-[8px]

                -translate-x-1/2

                bg-[#ECE7DC]

                z-30
                "

            />

            {/* Horizontal */}

            <div

                className="
                absolute

                left-0
                top-1/2

                h-[8px]

                w-full

                -translate-y-1/2

                bg-[#ECE7DC]

                z-30
                "

            />

        </motion.div>

        <motion.div

            animate={{

                opacity: zoomed ? 0 : 1,

                y: zoomed ? 10 : 0,

            }}

            transition={{

                duration:.35,

            }}

        >

            <BreatheButton

                onBreathe={() => {

                    setFogAmount(.45);

                    setTimeout(()=>{

                        setFogAmount(0);

                    },8000);

                }}

            />

        </motion.div>

    </motion.div>

  );
}