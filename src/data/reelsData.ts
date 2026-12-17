export type ReelCategory = "product" | "brand" | "reunion" | "viral" | "cinematic";

export type ReelBadgeType = "spec" | "collab" | "viral" | "pinned";

export interface ReelItem {
  id: string;
  shortcode: string;
  url: string;
  embedUrl: string;
  thumbnail: string;
  category: ReelCategory;
  viewsLabel: string;
  badgeType: ReelBadgeType;
  collabHandle?: string;
  featuredInHero?: boolean;
  title: {
    en: string;
    pt: string;
  };
  subtitle: {
    en: string;
    pt: string;
  };
}

export const REELS_DATA: ReelItem[] = [
  {
    id: "airpods-silence",
    shortcode: "DdPJhbduJeG",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdPJhbduJeG/",
    embedUrl: "https://www.instagram.com/reel/DdPJhbduJeG/embed/captioned/",
    thumbnail: "/reels/airpods-silence.jpg",
    category: "product",
    viewsLabel: "769",
    badgeType: "spec",
    featuredInHero: true,
    title: {
      en: "Apple AirPods Pro | Silence",
      pt: "Apple AirPods Pro | Silence",
    },
    subtitle: {
      en: "Macro product reveal & lighting study (Spec Ad)",
      pt: "Reveal de produto em macro e estudo de luz (Spec Ad)",
    },
  },
  {
    id: "rolex-time",
    shortcode: "DdPL-yGuHIK",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdPL-yGuHIK/",
    embedUrl: "https://www.instagram.com/reel/DdPL-yGuHIK/embed/captioned/",
    thumbnail: "/reels/rolex-time.jpg",
    category: "product",
    viewsLabel: "470",
    badgeType: "spec",
    featuredInHero: true,
    title: {
      en: "Rolex | Time",
      pt: "Rolex | Time",
    },
    subtitle: {
      en: "Luxury timepiece macro film (Spec Ad)",
      pt: "Filme macro de relojoaria de luxo (Spec Ad)",
    },
  },
  {
    id: "porsche-911",
    shortcode: "DdPdSNOE2ky",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdPdSNOE2ky/",
    embedUrl: "https://www.instagram.com/reel/DdPdSNOE2ky/embed/captioned/",
    thumbnail: "/reels/porsche-911.jpg",
    category: "brand",
    viewsLabel: "394",
    badgeType: "spec",
    featuredInHero: true,
    title: {
      en: "Porsche 911 | Born to Move",
      pt: "Porsche 911 | Born to Move",
    },
    subtitle: {
      en: "Automotive atmosphere & speed film (Spec Ad)",
      pt: "Campanha automotiva cinematográfica (Spec Ad)",
    },
  },
  {
    id: "ronaldo-young",
    shortcode: "DdU6dN2uuO8",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdU6dN2uuO8/",
    embedUrl: "https://www.instagram.com/reel/DdU6dN2uuO8/embed/captioned/",
    thumbnail: "/reels/ronaldo-young.jpg",
    category: "reunion",
    viewsLabel: "17.8K",
    badgeType: "pinned",
    featuredInHero: true,
    title: {
      en: "Ronaldo meets Younger Self",
      pt: "Ronaldo encontra Versão Jovem",
    },
    subtitle: {
      en: "Emotional AI reunion before becoming Fenômeno",
      pt: "Reencontro emocionante antes de virar o Fenômeno",
    },
  },
  {
    id: "kaysar-pacoquita",
    shortcode: "DeuFHlzuLUN",
    url: "https://www.instagram.com/danieljardim.ai/reel/DeuFHlzuLUN/",
    embedUrl: "https://www.instagram.com/reel/DeuFHlzuLUN/embed/captioned/",
    thumbnail: "/reels/kaysar-pacoquita.jpg",
    category: "viral",
    viewsLabel: "118K",
    badgeType: "viral",
    title: {
      en: "Kaysar & Paçoquita — Volcano",
      pt: "Kaysar & Paçoquita — Vulcão",
    },
    subtitle: {
      en: "Viral branded comedy POV featuring @kaysar.dadour",
      pt: "POV viral de humor com @kaysar.dadour e @amopacoquita",
    },
  },
  {
    id: "lance-ronaldo",
    shortcode: "DeCAvN8DbBf",
    url: "https://www.instagram.com/danieljardim.ai/reel/DeCAvN8DbBf/",
    embedUrl: "https://www.instagram.com/reel/DeCAvN8DbBf/embed/captioned/",
    thumbnail: "/reels/lance-ronaldo.jpg",
    category: "cinematic",
    viewsLabel: "118K",
    badgeType: "collab",
    collabHandle: "@lancedigital",
    title: {
      en: "Lance! × Ronaldo — Never Give Up",
      pt: "Lance! × Ronaldo — Nunca Desista",
    },
    subtitle: {
      en: "Official sports media collab with @lancedigital",
      pt: "Collab oficial de mídia esportiva com @lancedigital",
    },
  },
  {
    id: "nespresso-extraction",
    shortcode: "DdQGKYbkVPG",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdQGKYbkVPG/",
    embedUrl: "https://www.instagram.com/reel/DdQGKYbkVPG/embed/captioned/",
    thumbnail: "/reels/nespresso-extraction.jpg",
    category: "product",
    viewsLabel: "757",
    badgeType: "spec",
    title: {
      en: "Nespresso | Perfect Extraction",
      pt: "Nespresso | Perfect Extraction",
    },
    subtitle: {
      en: "Tactile food & beverage macro commercial (Spec Ad)",
      pt: "Comercial macro de café e textura (Spec Ad)",
    },
  },
  {
    id: "popo-young",
    shortcode: "Ddmlkj2uARf",
    url: "https://www.instagram.com/danieljardim.ai/reel/Ddmlkj2uARf/",
    embedUrl: "https://www.instagram.com/reel/Ddmlkj2uARf/embed/captioned/",
    thumbnail: "/reels/popo-young.jpg",
    category: "reunion",
    viewsLabel: "12.1K",
    badgeType: "pinned",
    title: {
      en: "Popó Freitas — Younger Self",
      pt: "Popó Freitas — Versão Jovem",
    },
    subtitle: {
      en: "Tribute conversation between champion & kid",
      pt: "Homenagem entre o garoto sonhador e o campeão",
    },
  },
  {
    id: "flavio-satire",
    shortcode: "DekfTwwOQaB",
    url: "https://www.instagram.com/danieljardim.ai/reel/DekfTwwOQaB/",
    embedUrl: "https://www.instagram.com/reel/DekfTwwOQaB/embed/captioned/",
    thumbnail: "/reels/flavio-satire.jpg",
    category: "viral",
    viewsLabel: "1.6M",
    badgeType: "viral",
    title: {
      en: "Viral Satire — Top Reach",
      pt: "Sátira Viral — 1.6M Views",
    },
    subtitle: {
      en: "Highest organic reach reel on @danieljardim.ai",
      pt: "Reel de maior alcance orgânico do perfil",
    },
  },
  {
    id: "mercedes-arrival",
    shortcode: "DdPieDgD--n",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdPieDgD--n/",
    embedUrl: "https://www.instagram.com/reel/DdPieDgD--n/embed/captioned/",
    thumbnail: "/reels/mercedes-arrival.jpg",
    category: "brand",
    viewsLabel: "468",
    badgeType: "spec",
    title: {
      en: "Mercedes-Benz | The Arrival",
      pt: "Mercedes-Benz | The Arrival",
    },
    subtitle: {
      en: "Luxury S-Class & architecture concept (Spec Ad)",
      pt: "Conceito de luxo automotivo e arquitetura (Spec Ad)",
    },
  },
  {
    id: "henry-klauss",
    shortcode: "Dd9OF08OK7P",
    url: "https://www.instagram.com/danieljardim.ai/reel/Dd9OF08OK7P/",
    embedUrl: "https://www.instagram.com/reel/Dd9OF08OK7P/embed/captioned/",
    thumbnail: "/reels/henry-klauss.jpg",
    category: "reunion",
    viewsLabel: "8.1K",
    badgeType: "pinned",
    title: {
      en: "Henry & Klauss — Time Reunion",
      pt: "Henry & Klauss — Reencontro",
    },
    subtitle: {
      en: "Illusionists meeting their younger selves",
      pt: "Ilusionistas encontrando suas versões jovens",
    },
  },
  {
    id: "paulo-sampaio",
    shortcode: "Dfk0h0KKuJV",
    url: "https://www.instagram.com/danieljardim.ai/reel/Dfk0h0KKuJV/",
    embedUrl: "https://www.instagram.com/reel/Dfk0h0KKuJV/embed/captioned/",
    thumbnail: "/reels/paulo-sampaio.jpg",
    category: "viral",
    viewsLabel: "84.8K",
    badgeType: "collab",
    collabHandle: "@paulosampaio_oficial",
    title: {
      en: "Paulo Sampaio — Viral Trend",
      pt: "Paulo Sampaio — Trend Viral",
    },
    subtitle: {
      en: "Creator collab driving 84.8K views",
      pt: "Collab com criador alcançando 84.8K views",
    },
  },
  {
    id: "vinijr-zefelipe",
    shortcode: "Df20a4EOlw5",
    url: "https://www.instagram.com/danieljardim.ai/reel/Df20a4EOlw5/",
    embedUrl: "https://www.instagram.com/reel/Df20a4EOlw5/embed/captioned/",
    thumbnail: "/reels/vinijr-zefelipe.jpg",
    category: "viral",
    viewsLabel: "30.3K",
    badgeType: "viral",
    title: {
      en: "Vini Jr. vs. Zé Felipe",
      pt: "Vini Jr. vs. Zé Felipe",
    },
    subtitle: {
      en: "Celebrity AI showdown comedy",
      pt: "Confronto viral de humor com personagens",
    },
  },
  {
    id: "dyson-air",
    shortcode: "DdPcP8mgFMa",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdPcP8mgFMa/",
    embedUrl: "https://www.instagram.com/reel/DdPcP8mgFMa/embed/captioned/",
    thumbnail: "/reels/dyson-air.jpg",
    category: "product",
    viewsLabel: "427",
    badgeType: "spec",
    title: {
      en: "Dyson | Air",
      pt: "Dyson | Air",
    },
    subtitle: {
      en: "Particle airflow & industrial design film (Spec Ad)",
      pt: "Simulação de fluxo de ar e design industrial (Spec Ad)",
    },
  },
  {
    id: "noir-fragrance",
    shortcode: "DdPpje3lWHw",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdPpje3lWHw/",
    embedUrl: "https://www.instagram.com/reel/DdPpje3lWHw/embed/captioned/",
    thumbnail: "/reels/noir-fragrance.jpg",
    category: "brand",
    viewsLabel: "321",
    badgeType: "spec",
    title: {
      en: "Noir | Fragrance",
      pt: "Noir | Fragrance",
    },
    subtitle: {
      en: "Dark luxury perfume campaign concept (Spec Ad)",
      pt: "Conceito dark de campanha de perfumaria (Spec Ad)",
    },
  },
  {
    id: "ronaldinho-tea",
    shortcode: "Df40QoxOiMn",
    url: "https://www.instagram.com/danieljardim.ai/reel/Df40QoxOiMn/",
    embedUrl: "https://www.instagram.com/reel/Df40QoxOiMn/embed/captioned/",
    thumbnail: "/reels/ronaldinho-tea.jpg",
    category: "viral",
    viewsLabel: "15.3K",
    badgeType: "viral",
    title: {
      en: "Ronaldinho & Fenômeno Tea",
      pt: "Ronaldinho & Fenômeno no Chá",
    },
    subtitle: {
      en: "Surreal football legends comedy reel",
      pt: "Humor surreal com lendas do futebol",
    },
  },
  {
    id: "adidas-factory",
    shortcode: "DdP4ID9DQ9z",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdP4ID9DQ9z/",
    embedUrl: "https://www.instagram.com/reel/DdP4ID9DQ9z/embed/captioned/",
    thumbnail: "/reels/adidas-factory.jpg",
    category: "product",
    viewsLabel: "454",
    badgeType: "spec",
    title: {
      en: "Adidas | The Shoe Factory",
      pt: "Adidas | The Shoe Factory",
    },
    subtitle: {
      en: "Mechanical sneaker assembly reveal (Spec Ad)",
      pt: "Montagem mecânica de tênis de performance (Spec Ad)",
    },
  },
  {
    id: "lego-machine",
    shortcode: "DdQUm3XCrcY",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdQUm3XCrcY/",
    embedUrl: "https://www.instagram.com/reel/DdQUm3XCrcY/embed/captioned/",
    thumbnail: "/reels/lego-machine.jpg",
    category: "product",
    viewsLabel: "823",
    badgeType: "spec",
    title: {
      en: "LEGO Technic | Machine",
      pt: "LEGO Technic | Machine",
    },
    subtitle: {
      en: "Engineering macro-to-reveal commercial (Spec Ad)",
      pt: "Comercial de engenharia da engrenagem ao carro (Spec Ad)",
    },
  },
  {
    id: "leica-moment",
    shortcode: "DdPw_mECvZZ",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdPw_mECvZZ/",
    embedUrl: "https://www.instagram.com/reel/DdPw_mECvZZ/embed/captioned/",
    thumbnail: "/reels/leica-moment.jpg",
    category: "cinematic",
    viewsLabel: "379",
    badgeType: "spec",
    title: {
      en: "Leica | The Moment",
      pt: "Leica | The Moment",
    },
    subtitle: {
      en: "Time-freeze narrative camera film (Spec Ad)",
      pt: "Narrativa cinematográfica congelando o tempo (Spec Ad)",
    },
  },
  {
    id: "canon-captured",
    shortcode: "DdP_LwwkX3N",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdP_LwwkX3N/",
    embedUrl: "https://www.instagram.com/reel/DdP_LwwkX3N/embed/captioned/",
    thumbnail: "/reels/canon-captured.jpg",
    category: "cinematic",
    viewsLabel: "385",
    badgeType: "spec",
    title: {
      en: "Canon | Captured",
      pt: "Canon | Captured",
    },
    subtitle: {
      en: "Worlds inside the lens storytelling (Spec Ad)",
      pt: "Mundos dentro da lente em storytelling visual (Spec Ad)",
    },
  },
  {
    id: "calebe-young",
    shortcode: "DdbrbjcOXbp",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdbrbjcOXbp/",
    embedUrl: "https://www.instagram.com/reel/DdbrbjcOXbp/embed/captioned/",
    thumbnail: "/reels/calebe-young.jpg",
    category: "reunion",
    viewsLabel: "3.5K",
    badgeType: "viral",
    title: {
      en: "Calebe Dias — Younger Self",
      pt: "Calebe Dias — Versão Jovem",
    },
    subtitle: {
      en: "Two-version dialogue tribute reel",
      pt: "Diálogo emocionante entre duas versões",
    },
  },
];
