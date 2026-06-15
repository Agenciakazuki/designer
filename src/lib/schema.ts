import { site, fullAddress } from "@/lib/site";

const base = site.url;

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.person,
  jobTitle: "Especialista em Criação de Sites para Restaurantes e SEO Local",
  email: `mailto:${site.email}`,
  url: base,
  image: `${base}/alexandre-santos.png`,
  worksFor: { "@type": "Organization", name: site.brand },
  knowsAbout: [
    "Criação de sites para restaurantes",
    "SEO local",
    "Google Meu Negócio",
    "Landing pages de conversão",
    "Copywriting estratégico",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: site.address.country,
  },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  name: site.brand,
  description:
    "Criação de sites profissionais para restaurantes e negócios locais com SEO local para atrair mais clientes pelo Google.",
  image: `${base}/alexandre-santos.png`,
  url: base,
  email: site.email,
  telephone: `+${site.whatsapp}`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: site.address.country,
  },
  areaServed: ["São Paulo", "Cotia", "Brasil"],
  founder: { "@type": "Person", name: site.person },
  identifier: { "@type": "PropertyValue", name: "CNPJ", value: site.cnpj },
  sameAs: [],
  knowsAbout: ["Criação de sites para restaurantes", "SEO local", "Landing pages"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: site.email,
    areaServed: "BR",
    availableLanguage: "Portuguese",
  },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function ld(obj: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(obj) };
}
