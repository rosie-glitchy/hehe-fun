"use client";

import { useEffect, useState } from "react";

export default function City() {

    const [lights, setLights] = useState<boolean[]>([]);

        useEffect(() => {

            const totalLights = 60;

            setLights(
                Array.from(
                    { length: totalLights },
                    () => Math.random() > 0.3
                )
            );

            const interval = setInterval(() => {

                setLights(prev => {

                    const next = [...prev];

                    const randomIndex =
                        Math.floor(
                            Math.random() * next.length
                        );

                    next[randomIndex] =
                        !next[randomIndex];

                    return next;

                });

            }, 450);

            return () => clearInterval(interval);

        }, []);

    return (

        <div
            className="
            absolute

            bottom-0

            flex

            w-full

            items-end

            justify-around
            "
        >

            {[80,120,140,95,150,110,135].map((height,index)=>(

                <div

                    key={index}

                    style={{
                        height,
                    }}

                    className="
                    relative

                    w-16

                    rounded-t-lg

                    bg-[#2B3142]
                    "

                >

                    {/* Windows */}

                        {Array.from({
                            length: Math.floor(height / 18)
                        }).map((_, i) => {

                            const lightIndex = index * 10 + i;

                            const isOn = lights[lightIndex];

                            return (

                                <div

                                    key={i}

                                    className={`
                                    absolute

                                    left-1/2

                                    h-2
                                    w-2

                                    -translate-x-1/2

                                    rounded-sm

                                    transition-all
                                    duration-700

                                    ${
                                        isOn
                                        ? "bg-yellow-200 shadow-[0_0_8px_rgba(255,230,120,.8)]"
                                        : "bg-slate-700"
                                    }
                                    `}

                                    style={{
                                        top: 10 + i * 16,
                                    }}

                                />

                            );

                        })}

                </div>

            ))}

        </div>

    );

}