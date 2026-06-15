import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MessageCircle, ArrowRight } from "lucide-react";
import expert from "@/assets/alexandre-santos.png";
import { whatsappLink, trackEvent } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-radial-glow pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <motion.div style={{ y: textY }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-primary"
          >
            Sites para Restaurantes · SEO Local
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-serif text-4xl leading-[1.05] sm:text-5xl md:text-6xl"
          >
            Sites para restaurantes em{" "}
            <span className="text-gradient-gold">São Paulo</span> que atraem clientes pelo Google
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-lg text-base text-muted-foreground sm:text-lg"
          >
            Criação de sites profissionais com SEO local em São Paulo. Mais visibilidade, mais
            reservas e mais autoridade para o seu negócio gastronômico.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_whatsapp", { location: "hero_cta" })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-105"
            >
              <MessageCircle size={18} /> Falar no WhatsApp
            </a>
            <Link
              to="/servicos"
              onClick={() => trackEvent("click_cta", { location: "hero", target: "servicos" })}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-soft px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Ver serviços <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-gold-soft shadow-gold">
            <img
              src={expert}
              alt="Alexandre Santos, especialista em criação de sites para restaurantes e SEO local"
              className="h-full w-full object-cover max-h-[420px] sm:max-h-[520px] md:max-h-none"
              width={880}
              height={1100}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-5">
              <p className="font-serif text-lg text-foreground">Alexandre Santos</p>
              <p className="text-xs text-muted-foreground">
                +12 anos no setor de restaurantes · Especialista em SEO local
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
