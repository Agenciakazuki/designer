import { MessageCircle } from "lucide-react";
import { whatsappLink, trackEvent } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      onClick={() => trackEvent("click_whatsapp", { location: "floating_button" })}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-gold transition-transform hover:scale-110"
    >
      <MessageCircle size={26} />
    </a>
  );
}
