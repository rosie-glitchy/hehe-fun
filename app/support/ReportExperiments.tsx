"use client";

import ReportSection from "./ReportSection";
import ExperimentCard from "./ExperimentCard";
import StatusCard from "./StatusCard";

export default function ReportExperiments() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">

      {/* LEFT */}

      <div className="lg:col-span-2">

        <ReportSection
          title="CURRENT EXPERIMENTS"
          heading="Laboratory Progress"
        >

          <div className="grid gap-5 md:grid-cols-2">

            <ExperimentCard
              id="001"
              title="Wrap Pop"
              status="Completed"
            />

            <ExperimentCard
              id="002"
              title="Wrap Pop Version II"
              status="Completed"
            />

            <ExperimentCard
              id="003"
              title="Ripple"
              status="In Progress"
            />

            <ExperimentCard
              id="004"
              title="Rain Window"
              status="Planned"
            />

            <ExperimentCard
              id="005"
              title="Periodic Table"
              status="Planned"
            />

          </div>

        </ReportSection>

      </div>

      {/* RIGHT */}

      <StatusCard />

    </div>
  );
}