"use client";

import { motion } from "framer-motion";

export default function Notebook() {

    return (

        <motion.div

            whileHover={{
                rotate:-3,
                y:-4,
            }}

            className="
            absolute

            left-1/2

            bottom-12

            -translate-x-[260px]

            z-30
            "

        >

            {/* Shadow */}

            <div

                className="
                absolute

                inset-0

                translate-x-2
                translate-y-2

                rounded-2xl

                bg-black/10

                blur-md
                "

            />

            {/* Cover */}

            <div

                className="
                relative

                h-40
                w-32

                rounded-2xl

                border

                border-[#E5DED0]

                bg-[#FFFDF8]

                shadow-xl

                overflow-hidden
                "

            >

                {/* Paper lines */}

                <div className="absolute inset-0">

                    {Array.from({
                        length:10
                    }).map((_,i)=>(

                        <div

                            key={i}

                            className="
                            absolute

                            left-0

                            h-px

                            w-full

                            bg-[#E8E2D5]
                            "

                            style={{
                                top:30+i*22
                            }}

                        />

                    ))}

                </div>

                {/* Margin */}

                <div

                    className="
                    absolute

                    left-6

                    top-0

                    h-full

                    w-px

                    bg-pink-300/60
                    "

                />

                {/* Spiral */}

                <div

                    className="
                    absolute

                    left-0

                    top-4

                    flex

                    -translate-x-1/2

                    flex-col

                    gap-3
                    "

                >

                    {Array.from({
                        length:10
                    }).map((_,i)=>(

                        <div

                            key={i}

                            className="
                            h-4

                            w-4

                            rounded-full

                            border-2

                            border-neutral-400

                            bg-[#FCFBFF]
                            "

                        />

                    ))}

                </div>

            </div>

        </motion.div>

    );

}