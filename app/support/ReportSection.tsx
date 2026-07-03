"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import PaperHoles from "./PaperHoles";

type Props = {
  title: string;
  heading: string;
  children: ReactNode;
};

export default function ReportSection({
  title,
  heading,
  children,
}: Props) {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
        paper-card

        relative

        overflow-hidden

        p-10
      "
    >
      <PaperHoles count={10} />

      <p
        className="text-xs tracking-[0.35em] text-violet-500"
        style={{
          fontFamily: "var(--font-mono)",
        }}
      >
        {title}
      </p>

      <h2
        className="mt-4 text-3xl font-bold"
        style={{
          fontFamily: "var(--font-space)",
        }}
      >
        {heading}
      </h2>

      <div className="mt-8 space-y-6 text-lg leading-9 text-neutral-600">
        {children}
      </div>
    </motion.section>
  );
}