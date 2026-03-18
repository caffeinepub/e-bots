import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AboutSection from "./components/AboutSection";
import CTASection from "./components/CTASection";
import ContactSection from "./components/ContactSection";
import CustomizationSection from "./components/CustomizationSection";
import DemoSection from "./components/DemoSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import IndustriesSection from "./components/IndustriesSection";
import LanguageSection from "./components/LanguageSection";
import Navbar from "./components/Navbar";
import ProblemSolution from "./components/ProblemSolution";
import TestimonialsSection from "./components/TestimonialsSection";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background font-sans">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ProblemSolution />
          <IndustriesSection />
          <CustomizationSection />
          <LanguageSection />
          <HowItWorks />
          <DemoSection />
          <TestimonialsSection />
          <CTASection />
          <ContactSection />
        </main>
        <Footer />
        <Toaster richColors position="top-right" />
      </div>
    </QueryClientProvider>
  );
}
