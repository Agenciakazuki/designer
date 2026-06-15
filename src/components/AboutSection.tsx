import escritorio from "@/assets/alexandre-escritorio.png";
import { Reveal } from "@/components/Reveal";

const highlights = ["Madero", "Coco Bambu", "Pirajá"];

export function AboutSection({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Heading = heading;
  return (
    <section id="sobre" className="bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/15 to-transparent blur-xl" />
            <img
              src={escritorio}
              alt="Alexandre Santos no escritório da Kazuki Marketing, de terno preto e segurando o celular"
              loading="lazy"
              className="relative rounded-3xl border border-gold-soft object-cover shadow-gold"
              width={1402}
              height={1122}
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Minha história
          </p>
          <Heading className="font-serif text-3xl leading-tight sm:text-4xl">
            Da operação dos grandes restaurantes para a sua{" "}
            <span className="text-gradient-gold">presença no Google</span>
          </Heading>

          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              Sou <strong className="text-foreground">Alexandre Santos</strong>. Trabalhei por mais
              de 12 anos no setor de restaurantes, sendo 8 anos em liderança operacional. Atuei em
              grandes operações como Madero, Coco Bambu e Pirajá, onde aprendi na prática os
              desafios de atrair clientes, organizar a operação e fortalecer a presença de um
              negócio gastronômico.
            </p>
            <p>
              Hoje uso essa experiência de campo, somada a ferramentas de última tecnologia, para
              ajudar restaurantes, negócios locais e empreendedores a criarem sites profissionais,
              posicionados no Google e preparados para atrair mais clientes — todos os dias.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {highlights.map((h) => (
              <span
                key={h}
                className="rounded-full border border-gold-soft px-4 py-1.5 text-sm text-foreground"
              >
                {h}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
