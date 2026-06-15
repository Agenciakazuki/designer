import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/services";

export function ServicesSection({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Heading = heading;
  return (
    <section id="servicos" className="bg-card/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            O que eu faço
          </p>
          <Heading className="font-serif text-3xl sm:text-4xl">
            Soluções completas para{" "}
            <span className="text-gradient-gold">atrair clientes pelo Google</span>
          </Heading>
          <p className="mt-4 text-muted-foreground">
            Tudo o que o seu restaurante ou negócio local precisa para ser encontrado, gerar
            confiança e converter visitantes em clientes.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-gold-soft hover:shadow-gold">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <service.icon size={24} />
                </span>
                <h3 className="mt-5 font-serif text-xl text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
