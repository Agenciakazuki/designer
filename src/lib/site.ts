/**
 * Dados centrais do negócio. Atualize aqui caso mudem.
 * Fonte: cartão CNPJ (MEI) + informações fornecidas no chat.
 */
export const site = {
  brand: "Alexandre Santos",
  tagline: "Criação de Sites para Restaurantes & SEO Local",
  person: "Alexandre Santos",
  legalName: "Alexandre Santos Souza",
  cnpj: "64.653.776/0001-93",
  // E-mail oficial informado no chat (NÃO usar o e-mail do cartão CNPJ)
  email: "Suporte@agenciakazuki.com.br",
  // WhatsApp oficial (formato internacional, só dígitos): (11) 98418-7080
  whatsapp: "5511984187080",
  whatsappMessage:
    "Olá Alexandre! Quero criar um site profissional para o meu restaurante e atrair mais clientes pelo Google.",
  address: {
    street: "Avenida Antonio Mathias de Camargo, 895 — Sala 7",
    district: "Centro",
    city: "Cotia",
    state: "SP",
    zip: "06700-158",
    country: "BR",
  },
  region: "São Paulo e região (Cotia, Grande SP) · atendimento em todo o Brasil",
  url: "https://www.agenciakazuki.com.br",
} as const;

export const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const fullAddress = `${site.address.street}, ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.zip}`;

/**
 * Eventos de analytics (Google Analytics 4).
 * Os eventos são enviados via gtag quando o GA4 estiver configurado no <head> do __root.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", name, params);
  }
}
