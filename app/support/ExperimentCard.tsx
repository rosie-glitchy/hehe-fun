"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock3 } from "lucide-react";

type Props = {
  id: string;
  title: string;
  status: "Completed" | "In Progress" | "Planned";
};

export default function ExperimentCard({
  id,
  title,
  status,
}: Props) {
  const completed = status === "Completed";
  const progress = status === "In Progress";

  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.01,
      }}
      className="
        rounded-3xl
        border
        border-violet-100
        bg-white/70
        p-6
        backdrop-blur-2xl
        shadow-lg
      "
    >
      <p
        className="text-xs tracking-[0.3em] text-violet-500"
        style={{
          fontFamily: "var(--font-mono)",
        }}
      >
        EXP {id}
      </p>

      <h3
        className="mt-4 text-2xl font-bold"
        style={{
          fontFamily: "var(--font-space)",
        }}
      >
        {title}
      </h3>

      <div className="mt-6 flex items-center gap-3">

        {completed && (
          <>
            <CheckCircle2
              size={18}
              className="text-green-500"
            />

            <span className="text-green-600 font-medium">
              Completed
            </span>
          </>
        )}

        {progress && (
          <>
            <Clock3
              size={18}
              className="text-orange-500"
            />

            <span className="font-medium text-orange-600">
              In Progress
            </span>
          </>
        )}

        {status === "Planned" && (
          <>
            <Clock3
              size={18}
              className="text-neutral-400"
            />

            <span className="font-medium text-neutral-500">
              Planned
            </span>
          </>
        )}

      </div>
    </motion.div>
  );
}