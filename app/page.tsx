"use client";

import { useState } from "react";
import Intro from "./components/Intro";
import Landing from "./components/Landing";
import Footer from "./components/Footer";

export default function Home() {

  const [finished, setFinished] = useState(false);

  return finished ? (
    <Landing />
  ) : (
    <Intro onFinish={() => setFinished(true)} />
  );
  <Footer />
}