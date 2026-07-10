"use client";

import { useEffect, useState } from "react";

export default function Clock() {

    const [time, setTime] = useState("");

    useEffect(() => {

        function update() {

            const now = new Date();

            setTime(

                now.toLocaleTimeString([], {

                    hour: "2-digit",

                    minute: "2-digit",

                })

            );

        }

        update();

        const timer = setInterval(update, 1000);

        return () => clearInterval(timer);

    }, []);

    return (

        <div

            className="
            absolute

            top-6
            right-6

            z-50

            rounded-full

            bg-black/20

            px-4
            py-2

            text-xs

            tracking-widest

            text-white

            backdrop-blur-md
            "

        >

            {time}

        </div>

    );

}