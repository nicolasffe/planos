import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Check } from "lucide-react";

interface PricingTier {
  name: string;
  description: string;
  price: string;
  features: string[];
  highlighted?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    description: "Ideal para pequenas equipes começando sua jornada de treinamento",
    price: "R$ 499",
    features: [
      "Até 3 trilhas personalizadas",
      "Suporte para 20 colaboradores",
      "Relatórios básicos de progresso",
      "Acesso por 6 meses",
      "Suporte por e-mail"
    ]
  },
  {
    name: "Profissional",
    description: "Perfeito para empresas em crescimento que buscam desenvolvimento contínuo",
    price: "R$ 1.299",
    features: [
      "Até 10 trilhas personalizadas",
      "Suporte para 100 colaboradores",
      "Relatórios avançados e analytics",
      "Acesso por 12 meses",
      "Suporte prioritário",
      "Consultoria mensal de 2 horas",
      "Certificados de conclusão"
    ],
    highlighted: true
  },
  {
    name: "Enterprise",
    description: "Solução completa para grandes organizações com necessidades específicas",
    price: "Personalizado",
    features: [
      "Trilhas ilimitadas",
      "Usuários ilimitados",
      "Dashboard executivo personalizado",
      "Acesso vitalício",
      "Suporte dedicado 24/7",
      "Consultoria semanal",
      "Integração com sistemas corporativos",
      "Gamificação e engajamento"
    ]
  }
];

export function PricingSection() {
  return (
    <div id="plans" className="w-full max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="mb-4">Planos de Trilhas Personalizadas</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Escolha o plano ideal para desenvolver sua equipe com trilhas de treinamento personalizadas
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingTiers.map((tier) => (
          <Card
            key={tier.name}
            className={`relative flex flex-col ${
              tier.highlighted ? "border-primary shadow-lg scale-105" : ""
            }`}
          >
            {tier.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full">
                Mais Popular
              </div>
            )}
            
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <CardDescription className="mt-2">
                {tier.description}
              </CardDescription>
              <div className="mt-4">
                <span className="text-muted-foreground">{tier.price}</span>
                {tier.price !== "Personalizado" && <span className="text-muted-foreground">/mês</span>}
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col">
              <ul className="space-y-3 mb-6 flex-1">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="w-full"
                variant={tier.highlighted ? "default" : "outline"}
              >
                {tier.price === "Personalizado" ? "Fale Conosco" : "Começar Agora"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
