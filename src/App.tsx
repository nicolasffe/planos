import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { HowItWorks } from "./components/HowItWorks";
import { PricingSection } from "./components/PricingSection";
import { PricingComparison } from "./components/PricingComparison";
import { FAQ } from "./components/FAQ";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Benefits />
      <HowItWorks />
      <PricingSection />
      <PricingComparison />
      <FAQ />
      
      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p className="mb-4">Transforme o desenvolvimento da sua equipe com trilhas personalizadas</p>
          <p>© 2025 Trilhas Corporativas. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}