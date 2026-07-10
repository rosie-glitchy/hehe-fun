"use client";

import { motion } from "framer-motion";

type Props = {
    onBreathe: () => void;
};

export default function BreatheButton({ onBreathe }: Props) {
    return (
        <motion.button
            whileHover={{
                scale: 1.05,
            }}
            whileTap={{
                scale: 0.96,
            }}
            onClick={(e) => {

                    e.stopPropagation();

                    onBreathe();

                }}
            className="
            absolute
            bottom-6
            right-6

            z-50

            rounded-full

            bg-white/15

            px-5
            py-3

            text-sm
            text-white

            backdrop-blur-md

            border

            border-white/20

            transition
            hover:bg-white/20
            "
        >
            🌬️ Breathe on Window
        </motion.button>
    );
}