import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import RegistrationForm from "@/components/RegistrationForm";
import SAWExplanation from "@/components/SAWExplanation";
import ResultsSection from "@/components/ResultsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <RegistrationForm />
      <SAWExplanation />
      <ResultsSection />
      <Footer />
    </div>
  );
};

export default Index;
