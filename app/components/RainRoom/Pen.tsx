"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Pen() {

    const [rotate, setRotate] = useState(false);

    return (

        <motion.button

            whileHover={{
                y:-3,
            }}

            animate={{
                rotate: rotate ? 22 : -12,
                x: rotate ? 10 : 0,
            }}

            transition={{
                type:"spring",
                stiffness:250,
                damping:16,
            }}

            onClick={() => setRotate(!rotate)}

            className="
            absolute

            left-1/2

            bottom-24

            -translate-x-[145px]

            z-40

            h-3
            w-28

            rounded-full

            bg-gradient-to-r

            from-violet-300

            via-violet-400

            to-violet-500

            shadow-lg
            "

        >

            {/* Tip */}

            <div

                className="
                absolute

                -right-2

                top-1/2

                h-0
                w-0

                -translate-y-1/2

                border-b-[6px]
                border-l-[12px]
                border-t-[6px]

                border-b-transparent
                border-l-[#E8D5B5]
                border-t-transparent
                "

            />

            {/* Cap */}

            <div

                className="
                absolute

                left-2

                top-0

                h-full

                w-6

                rounded-full

                bg-violet-700
                "

            />

        </motion.button>

    );

}