import Hero from "./Hero";
import FloatingBackground from "./FloatingBackground";
import Experiments from "./Experiments";
import Footer from "./Footer";

export default function Landing() {
  return (
    
    <main className="relative min-h-screen overflow-hidden bg-[#FCFBFF]">
      
      <FloatingBackground />
      
      <Hero />

      <Experiments />

      <Footer />

    </main>
  );
}