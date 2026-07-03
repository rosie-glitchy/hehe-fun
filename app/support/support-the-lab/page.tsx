"use client";

import FloatingBackground from "../../components/landing/FloatingBackground";

import ReportHeader from "../ReportHeader";
import ReportBackground from "../ReportBackground";
import ReportExperiments from "../ReportExperiments";
import FundingCard from "../FundingCard";
import LetterButton from "../LetterButton";

export default function SupportTheLabPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#FCFBFF] px-6 py-12">

      <FloatingBackground />

      <div className="relative z-10 mx-auto max-w-6xl space-y-6">

        <ReportHeader />

        <ReportBackground />

        <ReportExperiments />

        <FundingCard />

        <LetterButton />

      </div>

    </main>
  );
}