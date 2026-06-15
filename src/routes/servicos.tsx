import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicesSection } from "@/components/ServicesSection";
import { breadcrumbSchema, ld } from "@/lib/schema";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços | Criação de Sites e SEO Local para Restaurantes" },
      {
        name: "description",
        content:
          "Criação de sites profissionais, landing pages, SEO local e Google Meu Negócio para restaurantes e negócios locais em São Paulo.",
      },
      { property: "og:title", content: "Serviços | Alexandre Santos" },
      {
        property: "og:description",
        content: "Sites, SEO local e landing pages para restaurantes atraírem mais clientes.",
      },
      { property: "og:url", content: "/servicos" },
    ],
    links: [{ rel: "canonical", href: "https://www.agenciakazuki.com.br/servicos" }],
    scripts: [
      ld(
        breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Serviços", path: "/servicos" },
        ]),
      ),
    ],
  }),
  component: ServicosPage,
});

function ServicosPage() {
  return (
    <div className="pt-20">
      <section className="bg-radial-glow py-16 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Serviços
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">
            Criação de sites para restaurantes em{" "}
            <span className="text-gradient-gold">São Paulo</span>
          </h1>
          <p className="mt-5 text-muted-foreground">
            Soluções sob medida para restaurantes e negócios locais que querem autoridade digital,
            mais visibilidade e mais clientes.
          </p>
        </div>
      </section>

      <ServicesSection heading="h2" />

      <section className="bg-background py-16 text-center">
        <Link
          to="/contato"
          className="inline-flex rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-105"
        >
          Quero um orçamento
        </Link>
      </section>
    </div>
  );
}
