import { Card, CardContent } from "./ui/card";
import { Target, Zap, BarChart3, Shield, Users2, Rocket } from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "Totalmente Personalizado",
    description: "Trilhas criadas especificamente para as necessidades da sua empresa e cultura organizacional."
  },
  {
    icon: Zap,
    title: "Implementação Rápida",
    description: "Suas equipes começam a treinar em até 48 horas após a contratação do plano."
  },
  {
    icon: BarChart3,
    title: "Métricas em Tempo Real",
    description: "Dashboards interativos para acompanhar progresso, engajamento e resultados."
  },
  {
    icon: Shield,
    title: "Conteúdo Atualizado",
    description: "Acesso contínuo a novos conteúdos e atualizações sem custos adicionais."
  },
  {
    icon: Users2,
    title: "Suporte Especializado",
    description: "Equipe dedicada para ajudar na criação e otimização das trilhas de aprendizagem."
  },
  {
    icon: Rocket,
    title: "Resultados Comprovados",
    description: "Aumento médio de 40% na retenção de conhecimento dos colaboradores."
  }
];

export function Benefits() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="mb-4">Por Que Escolher Nossas Trilhas</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Uma plataforma completa para transformar o desenvolvimento da sua equipe
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((benefit, index) => (
          <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
