import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Impact from "@/components/Impact";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import WhyHireMe from "@/components/WhyHireMe";
import RoleFit from "@/components/RoleFit";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Impact />
        <Projects />
        <Journey />
        <WhyHireMe />
        <RoleFit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
