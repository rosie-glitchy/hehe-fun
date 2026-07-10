"use client";

import { motion } from "framer-motion";

export default function PassingLight(){

    return(

        <motion.div

            initial={{
                x:-250,
                opacity:0,
            }}

            animate={{
                x:900,
                opacity:[0,.7,.7,0],
            }}

            transition={{
                repeat:Infinity,
                repeatDelay:8,
                duration:6,
                ease:"linear",
            }}

            className="
            absolute

            bottom-12

            h-2
            w-32

            rounded-full

            bg-amber-300

            blur-xl
            "

        />

    );

}