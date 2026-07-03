"use client";

import ReportSection from "./ReportSection";

export default function ReportBackground() {
  return (
    <ReportSection
      title="BACKGROUND"
      heading="Origin of the Laboratory"
    >
      <p>
        The <strong>hehe.</strong> laboratory wasn't originally
        planned to become a long-term project.
      </p>

      <p>
        It started as a tiny side project built during breaks
        from two much larger software products.
      </p>

      <blockquote
        className="
          rounded-2xl

          border-l-4
          border-violet-400

          bg-violet-50

          px-6
          py-5

          italic

          text-violet-700
        "
      >
        Build tiny interactive experiments that make boring
        moments a little more fun.
      </blockquote>

      <p>
        What began as a single experiment slowly became a
        growing laboratory filled with playful interactions,
        satisfying animations, and tiny digital experiences.
      </p>

      <p>
        Every Friday, the laboratory grows with new
        experiments, improvements, and ideas.
      </p>
    </ReportSection>
  );
}