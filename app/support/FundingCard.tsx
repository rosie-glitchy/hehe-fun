"use client";

import { motion } from "framer-motion";
import { Coffee, FlaskConical } from "lucide-react";

export default function FundingCard() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 25,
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
        mt-10

        rounded-[36px]

        border
        border-violet-100

        bg-white/70

        p-10

        backdrop-blur-3xl

        shadow-xl
      "
    >
      <div className="grid gap-10 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <p
            className="text-xs tracking-[0.35em] text-violet-500"
            style={{
              fontFamily: "var(--font-mono)",
            }}
          >
            LABORATORY NOTES
          </p>

          <h2
            className="mt-4 text-4xl font-bold"
            style={{
              fontFamily: "var(--font-space)",
            }}
          >
            One Last Thing...
          </h2>

          <p className="mt-6 leading-8 text-neutral-600">
            This report automatically evolves as new
            experiments are completed.

            <br />
            <br />

            If you enjoyed today's experiments, you're always welcome back next Friday.
          </p>

          <div className="mt-10">

            <a
              href="https://buymeacoffee.com/YOURUSERNAME"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-3

                rounded-full

                bg-violet-500

                px-7
                py-4

                font-semibold

                text-white

                transition-all

                hover:scale-105
                hover:bg-violet-600
              "
            >
              <Coffee size={18} />

              Fund Experiment 003
            </a>

          </div>

        </div>

        {/* RIGHT */}

        <div
          className="
            rounded-3xl

            border

            border-violet-100

            bg-violet-50

            p-8
          "
        >

          <div className="flex items-center gap-3">

            <FlaskConical
              className="text-violet-500"
            />

            <h3 className="text-xl font-bold">

              Laboratory Metrics

            </h3>

          </div>

          <div className="mt-8 space-y-7">

            <div>

              <div className="flex justify-between">

                <span>Coffee Level</span>

                <span>18%</span>

              </div>

              <div className="mt-2 h-3 rounded-full bg-violet-100">

                <div className="h-full w-[18%] rounded-full bg-violet-500" />

              </div>

            </div>

            <div>

              <div className="flex justify-between">

                <span>Completed Experiments</span>

                <span>2 / 100</span>

              </div>

              <div className="mt-2 h-3 rounded-full bg-violet-100">

                <div className="h-full w-[2%] rounded-full bg-violet-500" />

              </div>

            </div>

            <div>

              <div className="flex justify-between">

                <span>Current Target</span>

                <span>Ripple</span>

              </div>

            </div>

            <div>

              <div className="flex justify-between">

                <span>Laboratory Status</span>

                <span className="text-green-600 font-semibold">

                  ACTIVE

                </span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </motion.section>
  );
}