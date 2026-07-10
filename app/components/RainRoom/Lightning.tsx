"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Props = {
    onFlash?: () => void;
};

export default function Lightning({
    onFlash,
}: Props) {

    const [flash, setFlash] = useState(false);

    useEffect(() => {

        let timeout: NodeJS.Timeout;

        function strike() {

            const nextStrike =

                8000 + Math.random() * 15000;

            timeout = setTimeout(() => {

                setFlash(true);

                setTimeout(() => {

                    setFlash(false);

                    onFlash?.();

                }, 120);

                strike();

            }, nextStrike);

        }

        strike();

        return () => clearTimeout(timeout);

    }, []);

    return (

        <motion.div

            animate={{

                opacity: flash ? .65 : 0,

            }}

            transition={{

                duration:.15,

            }}

            className="
            absolute
            inset-0

            bg-white

            pointer-events-none
            "

        />

    );

}