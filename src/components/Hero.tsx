import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const scrollToPlans = () => {
    const plansSection = document.getElementById("plans");
    plansSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-gradient-to-b from-muted/50 to-background py-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <Badge className="mb-6 gap-2" variant="secondary">
          <Sparkles className="w-4 h-4" />
          Plataforma de Desenvolvimento Corporativo
        </Badge>
        
        <h1 className="mb-6 max-w-4xl mx-auto">
          Trilhas de Treinamento Personalizadas para Sua Equipe
        </h1>
        
        <p className="text-muted-foreground max-w-3xl mx-auto mb-8">
          Desenvolva as competências essenciais da sua equipe com trilhas de aprendizagem sob medida. 
          Conteúdos relevantes, acompanhamento em tempo real e certificações que fazem a diferença.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Button size="lg" onClick={scrollToPlans}>
            Ver Planos
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button size="lg" variant="outline">
            Agendar Demonstração
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto pt-8 border-t border-border">
          <div>
            <div className="mb-2">+500</div>
            <p className="text-muted-foreground">Empresas atendidas</p>
          </div>
          <div>
            <div className="mb-2">+50.000</div>
            <p className="text-muted-foreground">Colaboradores capacitados</p>
          </div>
          <div>
            <div className="mb-2">4.9/5</div>
            <p className="text-muted-foreground">Avaliação média</p>
          </div>
        </div>
      </div>
    </div>
  );
}
