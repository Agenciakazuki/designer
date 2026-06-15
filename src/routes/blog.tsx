import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { breadcrumbSchema, ld } from "@/lib/schema";
import { site } from "@/lib/site";

/**
 * Estrutura preparada para o Blog SEO.
 * Cada post sugerido já vem com categoria, título, descrição e URL amigável.
 * Para publicar um artigo real, crie uma rota dinâmica (ex.: src/routes/blog.$slug.tsx).
 */
export const suggestedPosts = [
  {
    category: "SEO Local",
    title: "Como aparecer no Google Maps: guia para restaurantes em São Paulo",
    description:
      "Passo a passo para otimizar o Google Meu Negócio e atrair clientes da sua região.",
    slug: "como-aparecer-google-maps-restaurantes-sao-paulo",
    date: "2026-01-22",
  },
  {
    category: "Sites",
    title: "7 erros que fazem o site do seu restaurante perder clientes",
    description: "Os problemas mais comuns que afastam pedidos e reservas — e como corrigir.",
    slug: "erros-site-restaurante-perde-clientes",
    date: "2026-01-22",
  },
  {
    category: "Conversão",
    title: "Cardápio digital ou landing page: o que converte mais?",
    description: "Entenda quando usar cada formato para vender mais pelo WhatsApp.",
    slug: "cardapio-digital-ou-landing-page",
    date: "2026-01-22",
  },
  {
    category: "Google",
    title: "SEO local para restaurantes: o guia completo de 2026",
    description: "Tudo que você precisa para ranquear na sua cidade e lotar as mesas.",
    slug: "seo-local-para-restaurantes-guia-2026",
    date: "2026-01-22",
  },
];

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | SEO Local e Sites para Restaurantes — Alexandre Santos" },
      {
        name: "description",
        content:
          "Artigos sobre SEO local, criação de sites e marketing digital para restaurantes e negócios locais atraírem mais clientes pelo Google.",
      },
      { property: "og:title", content: "Blog | Alexandre Santos" },
      {
        property: "og:description",
        content: "Conteúdo de SEO local e sites para restaurantes.",
      },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "https://www.agenciakazuki.com.br/blog" }],
    scripts: [
      ld(
        breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Blog", path: "/blog" },
        ]),
      ),
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <div className="pt-20">
      <section className="bg-radial-glow py-16 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Blog</p>
          <h1 className="font-serif text-4xl sm:text-5xl">
            Conteúdo de <span className="text-gradient-gold">SEO local</span> para restaurantes
          </h1>
          <p className="mt-5 text-muted-foreground">
            Estratégias práticas para o seu negócio gastronômico ser encontrado no Google.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 sm:grid-cols-2 items-stretch">
          {suggestedPosts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 2) * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-gold-soft hover:shadow-gold">
                <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {post.category}
                </span>
                <h2 className="mt-4 font-serif text-xl text-foreground">{post.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{post.description}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Por {site.person}</span>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("pt-BR")}
                  </time>
                </div>
                <p className="mt-3 text-xs text-muted-foreground/70">/blog/{post.slug}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/contato"
            className="inline-flex rounded-full border border-gold-soft px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            Quer um site com blog SEO? Fale comigo
          </Link>
        </div>
      </section>
    </div>
  );
}
