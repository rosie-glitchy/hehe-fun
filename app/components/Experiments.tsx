"use client";

import ExperimentCard from "./ExperimentCard";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

const experiments = [
  {
    id: "001",
    title: "Wrap Pop",
    description: "Pop endless bubbles and relax.",
    status: "Playable",
    href: "/wrap-pop",
  },
  {
    id: "002",
    title: "Balloon Pop",
    description: "Coming soon...",
    status: "Brewing",
    href: "#",
  },
  {
    id: "003",
    title: "Ice Crack",
    description: "Coming soon...",
    status: "Brewing",
    href: "#",
  },
];

export default function Experiments() {

  const { scrollY } = useScroll();

  const opacity = useTransform(
    scrollY,

    [200, 650, 1200, 1600],

    [0, 1, 1, 0]
  );

  const y = useTransform(

    scrollY,

    [200,650,1600],

    [100,0,-40]

    );

  const scale = useTransform(
    scrollY,
    [250, 650],
    [0.97, 1]
  );

  return (
    <motion.section

      style={{
        opacity,
        y,
        scale,
      }}

      className="relative z-10 mx-auto max-w-6xl px-6 py-40"

      >

      <div className="mb-16 text-center">

        <p
          className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-500"
          style={{
            fontFamily: "var(--font-mono)",
          }}
        >
          🧪 CURRENT EXPERIMENTS
        </p>

        <h2
          className="text-4xl font-bold"
          style={{
            fontFamily: "var(--font-space)",
          }}
        >
          Tiny things to waste time on.
        </h2>

      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {experiments.map((experiment, index) => (

          <ExperimentCard

            key={experiment.id}

            delay={index * 0.15}

            {...experiment}

          />

        ))}

      </div>

    </motion.section>
  );
}