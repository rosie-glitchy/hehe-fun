"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import WaterTrail from "./WaterTrail";

type Drop = {
  id: number;
  left: number;
  top: number;
  size: number;
  speed: number;
};

type Props = {

    zoomed:boolean;

};

export default function GlassDroplets({

      zoomed,

  }:Props){

  const [drops, setDrops] = useState<Drop[]>([]);

  useEffect(() => {
    const initial = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 92,
      top: Math.random() * 60,
      size: 8 + Math.random() * 10,
      speed: 0.02 + Math.random() * 0.05,
    }));

    setDrops(initial);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setDrops((prev) =>
        prev.map((drop) => {
          let top = drop.top + drop.speed;

          if (top > 88) {
            top = -5;
          }

          return {
            ...drop,
            top,
          };
        })
      );
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    
    <motion.div

        animate={{

            opacity: zoomed ? 0 : 1,

        }}

        transition={{

            duration:.45,

        }}

    >
      
      {drops.map((drop) => (
        <div key={drop.id}>
          {/* Water Trail */}

          <WaterTrail
            left={drop.left}
            top={drop.top}
            height={drop.speed * 280}
          />

          {/* Droplet */}

          <div
            style={{
              left: `${drop.left}%`,
              top: `${drop.top}%`,
              width: drop.size,
              height: drop.size * 1.4,
            }}
            className="
              absolute
              rounded-full
              bg-white/30
              blur-[1px]
              shadow-[0_0_8px_rgba(255,255,255,.45)]
              pointer-events-none
            "
          >
            {/* Highlight */}

            <div
              className="
                absolute
                left-[22%]
                top-[18%]

                h-[22%]
                w-[22%]

                rounded-full

                bg-white/80
              "
            />
          </div>
        </div>
      ))}
    </motion.div>
  );
}