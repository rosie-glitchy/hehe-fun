"use client";

import { motion } from "framer-motion";

export default function Sky() {

    return (

        <div
            className="
            absolute
            inset-0
            overflow-hidden
            rounded-lg
            "
        >

            {/* Night Sky */}

            <div
                className="
                absolute
                inset-0

                bg-gradient-to-b

                from-[#66739A]

                via-[#59657F]

                to-[#2E3342]
                "
            />

            {/* Moon Glow */}

            <motion.div

                animate={{
                    opacity:[.45,.6,.45],
                }}

                transition={{
                    repeat:Infinity,
                    duration:6,
                }}

                className="
                absolute

                right-24

                top-16

                h-24

                w-24

                rounded-full

                bg-white/30

                blur-3xl
                "

            />

        </div>

    );

}