"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import useUISound from "@/hooks/useUISound";
import { useRouter } from "next/navigation";

const ui = useUISound();

type Props = {
  id: string;
  title: string;
  description: string;
  status: string;
  href: string;
  delay?: number;
  isNew?: boolean;
};

export default function ExperimentCard({
  id,
  title,
  description,
  status,
  href,
  delay = 0,
  isNew,
}: Props) {

  const router = useRouter();

  const isPlayable = status === "Playable";

  const card = (
    <motion.div
      onHoverStart={ui.card}
      whileHover={isPlayable ? { y: -8, scale: 1.02 } : {}}
      initial={{
        opacity: 0,
        y: 40,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
      }}

      transition={{
        delay,
        duration: .55,
      }}
      className={`group rounded-3xl border border-violet-100 bg-white/70 p-7 backdrop-blur-xl transition-all ${
        isPlayable
          ? "cursor-pointer hover:border-violet-300 hover:shadow-xl"
          : "cursor-default opacity-70"
      }`}
      onClick={() => {

              ui.click();
      }}
    >
      {/* Experiment Number */}
      <div className="mb-6 flex items-center gap-3">
        <p
          className="text-xs tracking-[0.25em] text-violet-500"
          style={{
            fontFamily: "var(--font-mono)",
          }}
        >
          EXP {id}
        </p>

        {isNew && (
          <span className="rounded-full bg-violet-500 px-2.5 py-1 text-[10px] font-bold uppercase text-white">
            NEW
          </span>
        )}
      </div>

      {/* Title */}
      <h3
        className="mb-3 text-2xl font-bold"
        style={{
          fontFamily: "var(--font-space)",
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p className="mb-8 text-neutral-500">
        {description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            isPlayable
                ? "bg-violet-100 text-violet-700"
                : "bg-neutral-100 text-neutral-500"
          }`}
        >
          {status}
        </span>

        {isPlayable ? (
            <ArrowUpRight
            size={20}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
        ) : (
            <span className="text-neutral-400">
                ↗
            </span>
        )}
      </div>
    </motion.div>
  );

  return isPlayable ? (
      <div
        className="block"
        onClick={() => {
          ui.click();

          sessionStorage.setItem(
            "landingScrollY",
            window.scrollY.toString()
          );

          router.push(href);
        }}
      >
        {card}
      </div>
    ) : (
      card
    );
}