import { Check, X } from "lucide-react";
import { Button } from "./ui/button";

interface Feature {
  name: string;
  starter: boolean | string;
  professional: boolean | string;
  enterprise: boolean | string;
}

const features: Feature[] = [
  {
    name: "Número de trilhas personalizadas",
    starter: "Até 3",
    professional: "Até 10",
    enterprise: "Ilimitado"
  },
  {
    name: "Colaboradores inclusos",
    starter: "20",
    professional: "100",
    enterprise: "Ilimitado"
  },
  {
    name: "Duração do acesso",
    starter: "6 meses",
    professional: "12 meses",
    enterprise: "Vitalício"
  },
  {
    name: "Relatórios e analytics",
    starter: "Básico",
    professional: "Avançado",
    enterprise: "Personalizado"
  },
  {
    name: "Certificados de conclusão",
    starter: false,
    professional: true,
    enterprise: true
  },
  {
    name: "Consultoria especializada",
    starter: false,
    professional: "2h/mês",
    enterprise: "Semanal"
  },
  {
    name: "Suporte prioritário",
    starter: false,
    professional: true,
    enterprise: true
  },
  {
    name: "Suporte 24/7 dedicado",
    starter: false,
    professional: false,
    enterprise: true
  },
  {
    name: "Dashboard executivo",
    starter: false,
    professional: false,
    enterprise: true
  },
  {
    name: "Integração com sistemas corporativos",
    starter: false,
    professional: false,
    enterprise: true
  },
  {
    name: "Gamificação e engajamento",
    starter: false,
    professional: false,
    enterprise: true
  }
];

const plans = [
  { name: "Starter", price: "R$ 499/mês", cta: "Começar Agora", variant: "outline" as const },
  { name: "Profissional", price: "R$ 1.299/mês", cta: "Começar Agora", variant: "default" as const, popular: true },
  { name: "Enterprise", price: "Personalizado", cta: "Fale Conosco", variant: "outline" as const }
];

export function PricingComparison() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="mb-4">Compare os Planos</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Veja em detalhes o que cada plano oferece para escolher a melhor opção para sua empresa
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4 min-w-64">Recursos</th>
              {plans.map((plan) => (
                <th key={plan.name} className="p-4 min-w-52">
                  <div className="flex flex-col items-center gap-2">
                    {plan.popular && (
                      <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full">
                        Mais Popular
                      </span>
                    )}
                    <div>{plan.name}</div>
                    <div className="text-muted-foreground">{plan.price}</div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr key={index} className="border-b hover:bg-muted/50 transition-colors">
                <td className="p-4">{feature.name}</td>
                <td className="p-4 text-center">
                  {typeof feature.starter === "boolean" ? (
                    feature.starter ? (
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground mx-auto" />
                    )
                  ) : (
                    <span className="text-muted-foreground">{feature.starter}</span>
                  )}
                </td>
                <td className="p-4 text-center">
                  {typeof feature.professional === "boolean" ? (
                    feature.professional ? (
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground mx-auto" />
                    )
                  ) : (
                    <span className="text-muted-foreground">{feature.professional}</span>
                  )}
                </td>
                <td className="p-4 text-center">
                  {typeof feature.enterprise === "boolean" ? (
                    feature.enterprise ? (
                      <Check className="w-5 h-5 text-primary mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground mx-auto" />
                    )
                  ) : (
                    <span className="text-muted-foreground">{feature.enterprise}</span>
                  )}
                </td>
              </tr>
            ))}
            <tr>
              <td className="p-4"></td>
              {plans.map((plan) => (
                <td key={plan.name} className="p-4">
                  <Button className="w-full" variant={plan.variant}>
                    {plan.cta}
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
