export type ReelCategory = "spec" | "stories" | "viral";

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
  // 3 Spec Ads
  {
    id: "airpods-silence",
    shortcode: "DdPJhbduJeG",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdPJhbduJeG/",
    videoUrl: "/videos/airpods-silence.mp4",
    thumbnail: "/reels/airpods-silence.jpg",
    category: "spec",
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
    category: "spec",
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
    category: "spec",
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

  // 3 Stories (Histórias — 3 Pinned Reunions)
  {
    id: "henry-klauss",
    shortcode: "Dd9OF08OK7P",
    url: "https://www.instagram.com/danieljardim.ai/reel/Dd9OF08OK7P/",
    videoUrl: "/videos/henry-klauss.mp4",
    thumbnail: "/reels/henry-klauss.jpg",
    category: "stories",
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
    id: "ronaldo-young",
    shortcode: "DdU6dN2uuO8",
    url: "https://www.instagram.com/danieljardim.ai/reel/DdU6dN2uuO8/",
    videoUrl: "/videos/ronaldo-young.mp4",
    thumbnail: "/reels/ronaldo-young.jpg",
    category: "stories",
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
    id: "popo-young",
    shortcode: "Ddmlkj2uARf",
    url: "https://www.instagram.com/danieljardim.ai/reel/Ddmlkj2uARf/",
    videoUrl: "/videos/popo-young.mp4",
    thumbnail: "/reels/popo-young.jpg",
    category: "stories",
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

  // 3 Virals (Virais)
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
    featuredInHero: true,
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
      en: "Virginia Trend × Paulo Sampaio",
      pt: "Trend Virginia — Paulo Sampaio",
    },
    subtitle: {
      en: "Creator collab driving 84.8K views",
      pt: "Collab com criador alcançando 84.8K views",
    },
  },
];
