import {
  Globe,
  Search,
  Rocket,
  TrendingUp,
  MapPinned,
  PenLine,
  Smartphone,
  MessageSquare,
  Newspaper,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Globe,
    title: "Criação de sites profissionais",
    description:
      "Sites rápidos, modernos e confiáveis que transmitem a autoridade do seu restaurante já no primeiro acesso.",
  },
  {
    icon: Search,
    title: "Sites com SEO local",
    description:
      "Estrutura otimizada para aparecer quando clientes da sua região buscam por restaurantes no Google.",
  },
  {
    icon: Rocket,
    title: "Landing pages de alta conversão",
    description:
      "Páginas focadas em transformar visitantes em reservas, pedidos e mesas cheias.",
  },
  {
    icon: TrendingUp,
    title: "Otimização para Google",
    description:
      "Performance, velocidade e técnica de SEO on-page para subir nos resultados de busca.",
  },
  {
    icon: MapPinned,
    title: "Estrutura para Google Meu Negócio",
    description:
      "Perfil otimizado e integrado ao site para dominar o mapa e a busca local.",
  },
  {
    icon: PenLine,
    title: "Copywriting estratégico",
    description:
      "Textos persuasivos que vendem a experiência do seu restaurante e geram desejo.",
  },
  {
    icon: Smartphone,
    title: "Design responsivo",
    description:
      "Experiência impecável no celular, onde a maioria dos seus clientes vai te encontrar.",
  },
  {
    icon: MessageSquare,
    title: "Integração com WhatsApp",
    description:
      "Botões e fluxos que levam o cliente direto para a conversa e aceleram o pedido.",
  },
  {
    icon: Newspaper,
    title: "Blogs para ranqueamento local",
    description:
      "Conteúdo estratégico que coloca seu restaurante na frente de quem busca na sua cidade.",
  },
];
