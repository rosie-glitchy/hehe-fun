import Hero from "./landing/Hero";
import FloatingBackground from "./landing/FloatingBackground";
import Experiments from "./landing/Experiments";
import Footer from "./landing/Footer";
import ScrollIndicator from "./landing/ScrollIndicator";
import FloatingCoffeeButton from "./landing/coffee/FloatingCoffeeButton";
import { useEffect } from "react";

export default function Landing() {

  useEffect(() => {
    const scrollY = sessionStorage.getItem("landingScrollY");

    if (scrollY) {
      setTimeout(() => {
        window.scrollTo({
          top: Number(scrollY),
          behavior: "instant",
        });

        sessionStorage.removeItem("landingScrollY");
      }, 50);
    }
  }, []);

  return (
    
    <main className="relative min-h-screen overflow-hidden bg-[#FCFBFF]">
      
      <FloatingBackground />

      <section className="relative min-h-screen">
      
        <Hero />

        <ScrollIndicator />

      </section>

      <Experiments />

      <Footer />

      <FloatingCoffeeButton />

    </main>
  );
}