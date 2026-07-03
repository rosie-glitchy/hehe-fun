"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, FlaskConical } from "lucide-react";

import ReportStamp from "./ReportStamp";
import PaperHoles from "./PaperHoles";

export default function ReportHeader() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
    >
      {/* Back Button */}

      <Link
        href="/"
        className="
          inline-flex
          items-center
          gap-2

          rounded-full

          border
          border-violet-100

          bg-white/70

          px-5
          py-3

          text-sm

          shadow-sm

          backdrop-blur-xl

          transition

          hover:border-violet-300
          hover:shadow-lg
        "
      >
        <ArrowLeft size={18} />
        Back to Laboratory
      </Link>

      {/* REPORT PAPER */}

      <section
        className="
          paper-card

          relative

          mt-8

          overflow-hidden

          p-10
        "
      >
        <PaperHoles />

        <div
          className="
            flex
            flex-wrap
            items-start
            justify-between
            gap-8
          "
        >
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="
                  rounded-full
                  bg-violet-100
                  px-3
                  py-1

                  text-[10px]

                  uppercase

                  tracking-[0.3em]

                  text-violet-600
                "
              >
                Declassified
              </span>

              <span className="text-sm text-neutral-400">
                Public Copy
              </span>
            </div>

            <h1
              className="mt-6 text-5xl font-bold"
              style={{
                fontFamily: "var(--font-space)",
              }}
            >
              LAB REPORT 001
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
              Internal documentation for the ongoing development
              of <strong>hehe.</strong>, a growing collection of
              tiny interactive experiments built for curious humans.
            </p>
          </div>

          <div
            className="
              rounded-3xl
              bg-violet-100
              p-7
            "
          >
            <FlaskConical
              size={42}
              className="text-violet-600"
            />
          </div>
        </div>

        {/* Metadata */}

        <div className="mt-10 border-t border-violet-100 pt-8">
          <div className="grid gap-6 md:grid-cols-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                Project
              </p>

              <h3 className="mt-2 font-semibold">
                hehe.
              </h3>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                Lead Researcher
              </p>

              <h3 className="mt-2 font-semibold">
                Rosie
              </h3>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                Status
              </p>

              <h3 className="mt-2 font-semibold text-green-600">
                ACTIVE
              </h3>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                Last Updated
              </p>

              <h3 className="mt-2 font-semibold">
                June 2026
              </h3>
            </div>
          </div>
        </div>

        <ReportStamp />
      </section>
    </motion.div>
  );
}