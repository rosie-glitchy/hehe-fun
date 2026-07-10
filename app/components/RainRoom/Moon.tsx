"use client";

import { motion } from "framer-motion";

export default function Moon(){

    return(

        <motion.div

            animate={{
                opacity:[.8,.95,.8],
                scale:[1,1.03,1],
            }}

            transition={{
                repeat:Infinity,
                duration:6,
            }}

            className="
            absolute

            right-20
            top-14

            h-20
            w-20

            rounded-full

            bg-[#FFF6D6]

            shadow-[0_0_60px_rgba(255,245,180,.55)]
            "

        >

            <div

                className="
                absolute

                right-2
                top-2

                h-5
                w-5

                rounded-full

                bg-[#FFEFB3]/60
                "

            />

        </motion.div>

    );

}