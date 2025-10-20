import { ClipboardList, Users, TrendingUp, Award } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Análise de Necessidades",
    description: "Nossa equipe analisa as competências necessárias e os objetivos de desenvolvimento da sua empresa para criar trilhas sob medida."
  },
  {
    icon: Users,
    title: "Implementação da Trilha",
    description: "Seus colaboradores recebem acesso imediato às trilhas personalizadas com conteúdos relevantes, vídeos, exercícios práticos e avaliações."
  },
  {
    icon: TrendingUp,
    title: "Acompanhamento em Tempo Real",
    description: "Monitore o progresso de cada colaborador através de dashboards interativos com métricas de engajamento e performance."
  },
  {
    icon: Award,
    title: "Certificação e Evolução",
    description: "Ao concluir as trilhas, colaboradores recebem certificados e você tem acesso a relatórios completos para planejar próximos passos."
  }
];

export function HowItWorks() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="mb-4">Como Funciona a Adesão</h2>
        <p className="text-muted-foreground max-w-3xl mx-auto">
          Nosso processo é simples e eficiente. Do diagnóstico à certificação, acompanhamos toda a jornada de desenvolvimento da sua equipe.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="relative">
            {/* Line connector */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-12 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-border z-0" />
            )}
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-primary-foreground" />
                </div>
              </div>
              
              <div className="mb-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-muted text-muted-foreground">
                {index + 1}
              </div>
              
              <h3 className="mb-3">{step.title}</h3>
              <p className="text-muted-foreground">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
