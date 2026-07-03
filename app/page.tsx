"use client";

import { useState,
  useEffect,
 } from "react";
import Intro from "./components/landing/Intro";
import Landing from "./components/Landing";
import Footer from "./components/landing/Footer";

export default function Home() {

  const [finished, setFinished] = useState(false);

  useEffect(() => {

      const params = new URLSearchParams(window.location.search);

      if (params.get("from") === "experiments") {

        setTimeout(() => {

          document
            .getElementById("experiments")
            ?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });

        }, 150);

      }

    }, []);

  return finished ? (
    <Landing />
  ) : (
    <Intro onFinish={() => setFinished(true)} />
  );
}