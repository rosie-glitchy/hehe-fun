"use client";

import { motion } from "framer-motion";

export default function Stars() {

    return (

        <div className="absolute inset-0 overflow-hidden">

            {Array.from({ length: 28 }).map((_, i) => {

                const size =

                    1 + Math.random() * 2;

                return (

                    <motion.div

                        key={i}

                        animate={{
                            opacity:[.15,.8,.15],
                            scale:[1,1.4,1],
                        }}

                        transition={{
                            repeat:Infinity,
                            duration:3+Math.random()*5,
                            delay:Math.random()*5,
                        }}

                        style={{

                            left:`${Math.random()*100}%`,

                            top:`${Math.random()*45}%`,

                            width:size,

                            height:size,

                        }}

                        className="
                        absolute

                        rounded-full

                        bg-white
                        "

                    />

                );

            })}

        </div>

    );

}