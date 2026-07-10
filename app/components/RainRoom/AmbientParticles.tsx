"use client";

import { motion } from "framer-motion";

export default function AmbientParticles() {

    return (

        <div className="absolute inset-0 pointer-events-none overflow-hidden">

            {Array.from({ length: 24 }).map((_, i) => {

                const size =
                    2 + Math.random() * 4;

                const left =
                    Math.random() * 100;

                const duration =
                    8 + Math.random() * 10;

                const delay =
                    Math.random() * 6;

                return (

                    <motion.div

                        key={i}

                        initial={{
                            y: 40,
                            opacity: 0,
                        }}

                        animate={{
                            y: [-10, -80, -150],
                            x: [0, 8, -6, 4],
                            opacity: [0, .35, .15, 0],
                        }}

                        transition={{
                            repeat: Infinity,
                            duration,
                            delay,
                            ease: "linear",
                        }}

                        style={{
                            left: `${left}%`,
                            width: size,
                            height: size,
                        }}

                        className="
                        absolute
                        bottom-0
                        rounded-full
                        bg-white/40
                        blur-[1px]
                        "

                    />

                );

            })}

        </div>

    );

}