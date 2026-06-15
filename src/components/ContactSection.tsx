import { useState, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";
import { site, whatsappLink, fullAddress, trackEvent } from "@/lib/site";

export function ContactSection({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Heading = heading;
  const [sending, setSending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");

    setSending(true);
    trackEvent("form_submit", { form: "contato" });

    // Sem backend: encaminha a mensagem para o WhatsApp do especialista.
    const text = `Olá Alexandre! Sou ${name}.%0ATelefone: ${phone}%0AE-mail: ${email}%0A%0A${message}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank", "noopener");

    toast.success("Mensagem pronta! Abrindo o WhatsApp para você enviar.");
    form.reset();
    setSending(false);
  }

  return (
    <section id="contato" className="bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Vamos conversar
          </p>
          <Heading className="font-serif text-3xl sm:text-4xl">
            Pronto para <span className="text-gradient-gold">lotar o seu restaurante</span>?
          </Heading>
          <p className="mt-4 max-w-md text-muted-foreground">
            Me conte sobre o seu negócio. Respondo rápido e mostro como podemos colocar o seu
            restaurante na frente de quem está buscando no Google.
          </p>

          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_whatsapp", { location: "contact_section" })}
                className="flex items-center gap-3 text-foreground hover:text-primary"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MessageCircle size={20} />
                </span>
                <span>
                  WhatsApp
                  <span className="block text-sm text-muted-foreground">Resposta rápida</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-foreground hover:text-primary">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail size={20} />
                </span>
                <span>
                  E-mail
                  <span className="block text-sm text-muted-foreground">{site.email}</span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-3 text-foreground">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin size={20} />
              </span>
              <span>
                Endereço
                <span className="block text-sm text-muted-foreground">{fullAddress}</span>
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-card p-7 shadow-gold"
          >
            <div className="grid gap-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Nome</label>
                <input
                  id="name" name="name" required
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none ring-ring focus:ring-2"
                  placeholder="Seu nome"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">Telefone</label>
                  <input
                    id="phone" name="phone" type="tel" required
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none ring-ring focus:ring-2"
                    placeholder="(11) 90000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">E-mail</label>
                  <input
                    id="email" name="email" type="email" required
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none ring-ring focus:ring-2"
                    placeholder="voce@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Mensagem</label>
                <textarea
                  id="message" name="message" rows={4} required
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none ring-ring focus:ring-2"
                  placeholder="Conte sobre o seu restaurante ou negócio..."
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                <Send size={18} /> Enviar mensagem
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
