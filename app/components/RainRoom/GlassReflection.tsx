"use client";

import { motion } from "framer-motion";

type Props = {
    zoomed:boolean;
};

export default function GlassReflection({
    zoomed,
}:Props){

    return(

        <motion.div

            animate={{

                opacity: zoomed ? 0 : 1,

            }}

            transition={{

                duration:.45,

            }}

            className="
            absolute
            inset-0

            pointer-events-none
            "

        >

            {/* Your existing reflection code here */}
            {/* left reflection */}
            <div
                className="
                absolute
                left-16
                top-0
                h-full
                w-14
                -skew-x-12
                bg-white/10
                blur-sm
                pointer-events-none
                "
            />

            {/* middle reflection */}
            <div
                className="
                absolute
                left-1/2
                top-0
                h-full
                w-6
                -translate-x-1/2
                bg-white/5
                blur-md
                pointer-events-none
                "
            />

            {/* upper glow */}
            <div
                className="
                absolute
                inset-x-0
                top-0
                h-24
                bg-gradient-to-b
                from-white/10
                to-transparent
                pointer-events-none
                "
            />
        </motion.div>

    );

}