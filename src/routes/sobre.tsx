import { createFileRoute, Link } from "@tanstack/react-router";
import { AboutSection } from "@/components/AboutSection";
import { breadcrumbSchema, personSchema, ld } from "@/lib/schema";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre Alexandre Santos | Especialista em Sites para Restaurantes" },
      {
        name: "description",
        content:
          "Conheça Alexandre Santos: mais de 12 anos no setor de restaurantes (Madero, Coco Bambu, Pirajá) hoje criando sites com SEO local para negócios gastronômicos.",
      },
      { property: "og:title", content: "Sobre Alexandre Santos" },
      {
        property: "og:description",
        content: "Da operação dos grandes restaurantes para a criação de sites com SEO local.",
      },
      { property: "og:url", content: "/sobre" },
    ],
    links: [{ rel: "canonical", href: "https://www.agenciakazuki.com.br/sobre" }],
    scripts: [
      ld(personSchema),
      ld(
        breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre" },
        ]),
      ),
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <div className="pt-20">
      <section className="bg-radial-glow py-12 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <h1 className="font-serif text-4xl sm:text-5xl">
            Sobre <span className="text-gradient-gold">Alexandre Santos</span>
          </h1>
        </div>
      </section>

      <AboutSection heading="h2" />

      <section className="bg-card/30 py-16 text-center">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-serif text-3xl">Experiência de campo + tecnologia</h2>
          <p className="mt-4 text-muted-foreground">
            Entendo a rotina de um restaurante porque vivi ela. É essa visão real do negócio que faço
            virar estratégia digital para você atrair mais clientes.
          </p>
          <Link
            to="/contato"
            className="mt-8 inline-flex rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-105"
          >
            Falar com Alexandre
          </Link>
        </div>
      </section>
    </div>
  );
}
