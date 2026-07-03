"use client";

import { motion } from "framer-motion";

export default function StatusCard() {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      className="
        rounded-3xl
        border
        border-violet-100
        bg-white/70
        p-8
        backdrop-blur-3xl
        shadow-lg
      "
    >
      <p
        className="text-xs tracking-[0.35em] text-violet-500"
        style={{
          fontFamily: "var(--font-mono)",
        }}
      >
        CURRENT STATUS
      </p>

      <div className="mt-6 space-y-4 text-neutral-700">

        <p>🧪 Laboratory Active</p>

        <p>🫧 2 Playable Experiments</p>

        <p>🚧 Experiment 003 in progress</p>

        <p>📅 Friday Releases</p>

      </div>
    </motion.div>
  );
}