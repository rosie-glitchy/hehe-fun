"use client";

import { labTitles } from "@/data/labTitles";
import { labMessages } from "@/data/labMessages";
import { footerQuotes } from "@/data/footerQuotes";
import useUISound from "@/hooks/useUISound";
import { motion,
    useScroll,
  useTransform,
 } from "framer-motion";
import {
  FlaskConical,
  ArrowUpRight,
  Heart,
  Bug,
  Lightbulb,
} from "lucide-react";

const ui = useUISound();

export default function Footer() {
    const { scrollY } = useScroll();

    const opacity = useTransform(
    scrollY,
    [1200, 1800],
    [0, 1]
    );

    const y = useTransform(
    scrollY,
    [1200, 1800],
    [100, 0]
    );

    const scale = useTransform(
    scrollY,
    [1200, 1800],
    [0.98, 1]
    );

    const title =
    labTitles[Math.floor(Math.random()*labTitles.length)];

    const message =
    labMessages[Math.floor(Math.random()*labMessages.length)];

    const footer =
    footerQuotes[Math.floor(Math.random()*footerQuotes.length)];

  return (
    <motion.footer

        style={{
        opacity,
        y,
        scale,
        }}

        className="
        relative
        z-20
        mt-40
        overflow-hidden

        border-t
        border-violet-100

        bg-white/60
        backdrop-blur-xl
        "
        >

      {/* Background Glow */}

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-50/30 to-violet-100/20" />

      <div className="relative mx-auto max-w-6xl px-6 py-24">

        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .6,
          }}
          className="text-center"
        >

          <div className="mb-4 flex justify-center">

            <div className="rounded-full border border-violet-200 bg-white/70 p-4 backdrop-blur-xl">

              <motion.div

                animate={{
                rotate:[0,-6,6,0],
                y:[0,-3,0],
                }}

                transition={{
                repeat:Infinity,
                duration:5,
                }}

                >

                <FlaskConical
                size={34}
                className="text-violet-500"
                />

                </motion.div>

            </div>

          </div>

          <p
            className="mb-3 text-xs uppercase tracking-[0.35em] text-violet-500"
            style={{
              fontFamily: "var(--font-mono)",
            }}
          >
            {title}
          </p>

          <h2
            className="text-4xl font-black"
            style={{
                fontFamily: "var(--font-space)",
            }}
            >
            The experiment is over.
            </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-500">
            {message}
            <br />
            The laboratory is always working on more tiny experiments.
          </p>

        </motion.div>

        {/* Divider */}

        <div className="my-20 h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent" />

        {/* Cards */}

        <div className="grid gap-6 md:grid-cols-3">

          {/* Suggestions */}

          <motion.a

            onHoverStart={ui.card}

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
                delay: 0,
                duration: .6,
                }}

            whileHover={{
              y: -6,
              scale: 1.02,
            }}

            href="https://tally.so/r/b5Derg"

            className="
            group
            rounded-3xl
            border
            border-violet-100
            bg-white/70
            p-7
            backdrop-blur-xl
            transition
            "

          >

            <Lightbulb
              className="mb-5 text-violet-500"
              size={28}
            />

            <h3 className="mb-3 text-xl font-bold">
              Suggest an Experiment
            </h3>

            <p className="leading-relaxed text-neutral-500">
                Have a strange idea?
                <br />
                The laboratory loves weird,
                relaxing, and completely unnecessary experiments.
                <br />
                <br />
                If it makes someone smile,
                we probably want to build it.
                </p>

            <div className="mt-6 flex items-center gap-2 text-violet-500">

              Drop an Idea into the Lab

              <ArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </div>

          </motion.a>

          {/* Bugs */}

          <motion.a

            onHoverStart={ui.card}

            transition={{
                delay: .15,
                duration: .6,
                }}
            whileHover={{
            y: -8,
            scale: 1.03,
            }}

            whileTap={{
            scale: .98,
            }}

            href="https://tally.so/r/1Ax4vQ"

            className="
            group
            rounded-3xl
            border
            border-violet-100
            bg-white/70
            p-7
            backdrop-blur-xl
            transition
            "

          >

            <Bug
              className="mb-5 text-violet-500"
              size={28}
            />

            <h3 className="mb-3 text-xl font-bold">
              Report a Bug
            </h3>

            <p className="leading-relaxed text-neutral-500">
                Something escaped the laboratory?
                <br />
                <br />
                Tell us what happened.
                We'll quietly put everything
                back where it belongs.
                </p>

            <div className="mt-6 flex items-center gap-2 text-violet-500">

              Notify the Scientists

              <ArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </div>

          </motion.a>

          {/* Roadmap */}

          <motion.div

            onHoverStart={ui.card}

            transition={{
                delay: .3,
                duration: .6,
                }}

            whileHover={{
              y: -6,
            }}

            className="
            rounded-3xl
            border
            border-violet-100
            bg-white/70
            p-7
            backdrop-blur-xl
            "

          >

            <h3 className="mb-6 text-xl font-bold">
              Currently Brewing
            </h3>

            <div className="space-y-4 text-neutral-600">

              <div className="flex items-center justify-between">

                <span>🫧 Wrap Pop Version I</span>

                <span className="text-green-500">
                  Live
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span>🫧 Wrap Pop Version II</span>

                <span className="text-green-500">
                  Live
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span>🌊 Ripple</span>

                <span className="text-green-500">
                  Live
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span>🌧 Rain Window</span>

                <span className="text-amber-500">
                  Brewing
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span>⚛️ Periodic Table</span>

                <span className="text-amber-500">
                  Brewing
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span>❓ Secret Experiment</span>

                <span className="text-neutral-400">
                  Classified
                </span>

              </div>

            </div>

          </motion.div>

        </div>

        {/* Divider */}

        <div className="my-20 h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent" />

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">

          <div>

            <p
              className="text-sm text-neutral-500"
              style={{
                fontFamily: "var(--font-mono)",
              }}
            >
              LAB BUILD 001.0.0.1
            </p>

            <p className="mt-2 text-neutral-400">
              {footer}
            </p>

            <p className="mt-8 text-xs text-neutral-300">

                End of report.

                </p>

          </div>

          <div className="flex items-center gap-2 text-neutral-400">

            <Heart
              size={16}
              className="fill-violet-400 text-violet-400"
            />

            hehe.

          </div>

        </div>

      </div>

    </motion.footer>
  );
}