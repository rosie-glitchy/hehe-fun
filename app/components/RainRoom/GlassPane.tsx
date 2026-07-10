"use client";

import { motion } from "framer-motion";

type Props = {

    zoomed:boolean;

    children:React.ReactNode;

};

export default function GlassPane({

    zoomed,

    children,

}:Props){

    return(

        <motion.div

            animate={{

                x:zoomed?-28:0,

                rotateY:zoomed?-8:0,

                scale:.999,

            }}

            transition={{

                type:"spring",

                stiffness:110,

                damping:18,

            }}

            style={{

                transformOrigin:"left center",

            }}

            className="
            absolute

            left-0
            top-0

            h-full
            w-1/2

            overflow-hidden
            "

        >

            {children}

        </motion.div>

    );

}