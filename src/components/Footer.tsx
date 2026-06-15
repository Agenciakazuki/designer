import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { site, whatsappLink, fullAddress, trackEvent } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl divide-y divide-border md:divide-y-0 gap-0 md:gap-10 px-5 py-14 md:grid-cols-3">
        <div className="pb-8 md:pb-0">
          <p className="font-serif text-xl font-semibold tracking-[0.2em]">
            ALEXANDRE<span className="text-gradient-gold"> SANTOS</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            {site.tagline}. Especialista em transformar a experiência de quem viveu o setor
            gastronômico em sites que atraem clientes pelo Google.
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="py-8 md:py-0">
          <h2 className="font-serif text-lg text-foreground">Navegação</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Início</Link></li>
            <li><Link to="/servicos" className="hover:text-primary">Serviços</Link></li>
            <li><Link to="/sobre" className="hover:text-primary">Sobre Alexandre</Link></li>
            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
            <li><Link to="/contato" className="hover:text-primary">Contato</Link></li>
          </ul>
        </nav>

        <div className="pt-8 md:pt-0">
          <h2 className="font-serif text-lg text-foreground">Contato</h2>
          <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
            <li>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_whatsapp", { location: "footer" })}
                className="flex items-center gap-2 hover:text-primary"
              >
                <MessageCircle size={16} className="text-primary" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-primary">
                <Mail size={16} className="text-primary" /> {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
              <span>{fullAddress}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {site.brand} · CNPJ {site.cnpj} · {site.address.city}/
          {site.address.state}
        </p>
      </div>
    </footer>
  );
}
