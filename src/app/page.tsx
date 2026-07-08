import Features from "@/components/layout/features";
import Footer from "@/components/layout/footer";
import Hero from "@/components/layout/hero";
import HowItWorks from "@/components/layout/how-it-works";
import Navbar from "@/components/layout/navbar";
import TrustSection from "@/components/layout/trust-section";


export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <Hero />

      <Features />

      <HowItWorks />

      <TrustSection />

      <Footer />

    </main>
  );
}