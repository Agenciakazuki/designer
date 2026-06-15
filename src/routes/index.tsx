import { createFileRoute, Link } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { breadcrumbSchema, faqSchema, ld } from "@/lib/schema";

export const faqs = [
  {
    q: "Quanto custa criar um site para restaurante?",
    a: "O investimento varia conforme o porte do projeto e os recursos necessários. Fale comigo no WhatsApp e monto uma proposta personalizada para o seu restaurante.",
  },
  {
    q: "O site vai aparecer no Google?",
    a: "Sim. Todos os sites são construídos com SEO local desde a base, estrutura semântica correta e integração com o Google Meu Negócio para atrair clientes da sua região.",
  },
  {
    q: "Você atende restaurantes fora de São Paulo?",
    a: "Atendo restaurantes e negócios locais em todo o Brasil. A base fica em Cotia/SP, mas o atendimento é 100% online.",
  },
  {
    q: "Em quanto tempo o site fica pronto?",
    a: "Depende do escopo, mas a maioria dos projetos fica pronta entre 1 e 3 semanas. Landing pages podem ser entregues ainda mais rápido.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:url", content: "/" },
    ],
    scripts: [
      ld(breadcrumbSchema([{ name: "Início", path: "/" }])),
      ld(faqSchema(faqs)),
    ],
  }),
  component: Index,
});

function FaqSection() {
  return (
    <section className="bg-card/30 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Perguntas frequentes
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl">Dúvidas comuns</h2>
        </Reveal>
        <div className="mt-10 space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <details className="group rounded-2xl border border-border bg-card p-6">
                <summary className="cursor-pointer list-none font-serif text-lg text-foreground">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <FaqSection />
      <ContactSection />
      <section className="bg-radial-glow py-20 text-center">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Seu restaurante merece ser <span className="text-gradient-gold">encontrado</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Vamos construir uma presença digital que trabalha por você todos os dias.
          </p>
          <Link
            to="/contato"
            className="mt-8 inline-flex rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-105"
          >
            Solicitar orçamento
          </Link>
        </div>
      </section>
    </>
  );
}
