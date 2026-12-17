export type ReelCategory = "product" | "brand" | "reunion" | "viral" | "cinematic";

export type ReelBadgeType = "spec" | "collab" | "viral" | "pinned";

export type ReelOrientation = "vertical" | "horizontal";

export interface ReelItem {
  id: string;
  shortcode: string;
  url: string;
  videoUrl: string;
  thumbnail: string;
  category: ReelCategory;
  orientation: ReelOrientation;
  duration: string;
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
    videoUrl: "/videos/airpods-silence.mp4",
    thumbnail: "/reels/airpods-silence.jpg",
    category: "product",
    orientation: "horizontal",
    duration: "0:10",
    viewsLabel: "769",
    badgeType: "spec",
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
    videoUrl: "/videos/rolex-time.mp4",
    thumbnail: "/reels/rolex-time.jpg",
    category: "product",
    orientation: "horizontal",
    duration: "0:10",
    viewsLabel: "470",
    badgeType: "spec",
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
    videoUrl: "/videos/porsche-911.mp4",
    thumbnail: "/reels/porsche-911.jpg",
    category: "brand",
    orientation: "horizontal",
    duration: "0:10",
    viewsLabel: "394",
    badgeType: "spec",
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
    videoUrl: "/videos/ronaldo-young.mp4",
    thumbnail: "/reels/ronaldo-young.jpg",
    category: "reunion",
    orientation: "vertical",
    duration: "0:58",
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
    videoUrl: "/videos/kaysar-pacoquita.mp4",
    thumbnail: "/reels/kaysar-pacoquita.jpg",
    category: "viral",
    orientation: "vertical",
    duration: "0:13",
    viewsLabel: "118K",
    badgeType: "viral",
    featuredInHero: true,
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
    videoUrl: "/videos/lance-ronaldo.mp4",
    thumbnail: "/reels/lance-ronaldo.jpg",
    category: "cinematic",
    orientation: "vertical",
    duration: "0:58",
    viewsLabel: "118K",
    badgeType: "collab",
    collabHandle: "@lancedigital",
    featuredInHero: true,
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
    videoUrl: "/videos/nespresso-extraction.mp4",
    thumbnail: "/reels/nespresso-extraction.jpg",
    category: "product",
    orientation: "horizontal",
    duration: "0:10",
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
    videoUrl: "/videos/popo-young.mp4",
    thumbnail: "/reels/popo-young.jpg",
    category: "reunion",
    orientation: "horizontal",
    duration: "1:13",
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
    videoUrl: "/videos/flavio-satire.mp4",
    thumbnail: "/reels/flavio-satire.jpg",
    category: "viral",
    orientation: "vertical",
    duration: "0:10",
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
    videoUrl: "/videos/mercedes-arrival.mp4",
    thumbnail: "/reels/mercedes-arrival.jpg",
    category: "brand",
    orientation: "horizontal",
    duration: "0:10",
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
    videoUrl: "/videos/henry-klauss.mp4",
    thumbnail: "/reels/henry-klauss.jpg",
    category: "reunion",
    orientation: "vertical",
    duration: "1:15",
    viewsLabel: "8.1K",
    badgeType: "pinned",
    featuredInHero: true,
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
    videoUrl: "/videos/paulo-sampaio.mp4",
    thumbnail: "/reels/paulo-sampaio.jpg",
    category: "viral",
    orientation: "vertical",
    duration: "0:52",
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
    videoUrl: "/videos/vinijr-zefelipe.mp4",
    thumbnail: "/reels/vinijr-zefelipe.jpg",
    category: "viral",
    orientation: "vertical",
    duration: "0:14",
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
    videoUrl: "/videos/dyson-air.mp4",
    thumbnail: "/reels/dyson-air.jpg",
    category: "product",
    orientation: "horizontal",
    duration: "0:10",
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
    videoUrl: "/videos/noir-fragrance.mp4",
    thumbnail: "/reels/noir-fragrance.jpg",
    category: "brand",
    orientation: "horizontal",
    duration: "0:10",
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
    videoUrl: "/videos/ronaldinho-tea.mp4",
    thumbnail: "/reels/ronaldinho-tea.jpg",
    category: "viral",
    orientation: "vertical",
    duration: "0:08",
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
    videoUrl: "/videos/adidas-factory.mp4",
    thumbnail: "/reels/adidas-factory.jpg",
    category: "product",
    orientation: "horizontal",
    duration: "0:10",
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
    videoUrl: "/videos/lego-machine.mp4",
    thumbnail: "/reels/lego-machine.jpg",
    category: "product",
    orientation: "horizontal",
    duration: "0:10",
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
    videoUrl: "/videos/leica-moment.mp4",
    thumbnail: "/reels/leica-moment.jpg",
    category: "cinematic",
    orientation: "horizontal",
    duration: "0:10",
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
    videoUrl: "/videos/canon-captured.mp4",
    thumbnail: "/reels/canon-captured.jpg",
    category: "cinematic",
    orientation: "horizontal",
    duration: "0:10",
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
    videoUrl: "/videos/calebe-young.mp4",
    thumbnail: "/reels/calebe-young.jpg",
    category: "reunion",
    orientation: "horizontal",
    duration: "0:58",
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
