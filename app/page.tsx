import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import StackSection from "@/components/StackSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-void">
      <Navbar />
      <Hero />
      <ProblemSection />
      <ArchitectureSection />
      <StackSection />
      <Footer />
    </main>
  );
}
