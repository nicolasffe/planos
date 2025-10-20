import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    question: "Como funciona a personalização das trilhas de treinamento?",
    answer: "Após a contratação, nossa equipe de especialistas realiza uma reunião de diagnóstico com sua empresa para entender as necessidades específicas, objetivos de desenvolvimento e competências que desejam desenvolver. Com base nessa análise, criamos trilhas de aprendizagem customizadas com conteúdos, exercícios e avaliações alinhados à cultura e metas da sua organização."
  },
  {
    question: "Posso alterar meu plano posteriormente?",
    answer: "Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. No caso de upgrade, a diferença é calculada proporcionalmente e você tem acesso imediato aos novos recursos. Para downgrade, as mudanças entram em vigor no próximo ciclo de cobrança, mas você mantém os benefícios do plano atual até lá."
  },
  {
    question: "O que acontece se eu exceder o número de colaboradores do meu plano?",
    answer: "Se você precisar adicionar mais colaboradores além do limite do seu plano, oferecemos pacotes adicionais ou você pode fazer upgrade para o próximo plano. No plano Starter e Profissional, cada colaborador adicional tem um custo de R$ 15/mês. No Enterprise, o número de usuários é ilimitado."
  },
  {
    question: "Os certificados são reconhecidos?",
    answer: "Sim, todos os certificados emitidos pela nossa plataforma são digitais, verificáveis e contêm informações detalhadas sobre a trilha concluída, carga horária e competências desenvolvidas. Eles podem ser compartilhados no LinkedIn e outros perfis profissionais."
  },
  {
    question: "Como funciona o período de teste?",
    answer: "Oferecemos 14 dias de teste gratuito em todos os planos (exceto Enterprise, que possui demonstração personalizada). Durante o período de teste, você tem acesso completo a todos os recursos do plano escolhido. Não é necessário cartão de crédito para começar o teste."
  },
  {
    question: "Posso integrar a plataforma com nossos sistemas internos?",
    answer: "Sim! O plano Enterprise inclui integração completa com sistemas de RH, LMS (Learning Management Systems) e outras ferramentas corporativas através de APIs e SSO (Single Sign-On). Nos planos Starter e Profissional, oferecemos integrações básicas via webhooks."
  },
  {
    question: "Como funciona o suporte técnico?",
    answer: "O plano Starter inclui suporte por e-mail com resposta em até 24h úteis. O Profissional tem suporte prioritário com resposta em até 4h úteis, incluindo chat. O Enterprise conta com suporte dedicado 24/7 via telefone, chat e e-mail, além de um gerente de conta exclusivo."
  },
  {
    question: "Existe fidelidade ou posso cancelar a qualquer momento?",
    answer: "Não trabalhamos com fidelidade. Você pode cancelar sua assinatura a qualquer momento sem taxas adicionais. O acesso aos conteúdos permanece ativo até o final do período já pago. Todos os dados e relatórios podem ser exportados antes do cancelamento."
  }
];

export function FAQ() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="mb-4">Perguntas Frequentes</h2>
        <p className="text-muted-foreground">
          Tire suas dúvidas sobre nossos planos e o funcionamento da plataforma
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
