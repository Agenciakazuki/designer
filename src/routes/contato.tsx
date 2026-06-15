import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/ContactSection";
import { breadcrumbSchema, ld } from "@/lib/schema";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato | Alexandre Santos — Sites para Restaurantes" },
      {
        name: "description",
        content:
          "Fale com Alexandre Santos pelo WhatsApp ou e-mail e crie um site profissional com SEO local para o seu restaurante em São Paulo.",
      },
      { property: "og:title", content: "Contato | Alexandre Santos" },
      {
        property: "og:description",
        content: "Solicite um orçamento para o site do seu restaurante.",
      },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "https://www.agenciakazuki.com.br/contato" }],
    scripts: [
      ld(
        breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ]),
      ),
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-20">
      <section className="bg-radial-glow py-12 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <h1 className="font-serif text-4xl sm:text-5xl">
            Vamos <span className="text-gradient-gold">conversar</span>
          </h1>
        </div>
      </section>
      <ContactSection heading="h2" />
    </div>
  );
}
