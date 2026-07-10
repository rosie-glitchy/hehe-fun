"use client";

import { motion } from "framer-motion";

export default function Clouds() {

    return (

        <div className="absolute inset-0 overflow-hidden">

            {/* Cloud 1 */}

            <motion.div

                animate={{
                    x:[-120,40,-120],
                }}

                transition={{
                    repeat:Infinity,
                    duration:80,
                    ease:"linear",
                }}

                className="
                absolute

                top-12
                left-10

                h-24
                w-48

                rounded-full

                bg-white/10

                blur-3xl
                "

            />

            {/* Cloud 2 */}

            <motion.div

                animate={{
                    x:[60,-60,60],
                }}

                transition={{
                    repeat:Infinity,
                    duration:95,
                    ease:"linear",
                }}

                className="
                absolute

                top-28
                right-10

                h-20
                w-56

                rounded-full

                bg-white/8

                blur-[70px]
                "

            />

        </div>

    );

}