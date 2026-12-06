import type { Track } from "@/lib/types";

export const TRACKS: Track[] = [
  { id: "economic", nameAr: "التنمية الاقتصادية", nameEn: "Economic Development", color: "#2F8A66", icon: "trending-up" },
  { id: "quality", nameAr: "جودة الحياة والثقافة والتراث", nameEn: "Quality of Life, Culture & Heritage", color: "#A88838", icon: "sparkles" },
  { id: "sustainability", nameAr: "الاستدامة البيئية", nameEn: "Environmental Sustainability", color: "#5EA572", icon: "leaf" },
  { id: "infrastructure", nameAr: "البنية التحتية", nameEn: "Infrastructure", color: "#2E7AB0", icon: "building-2" },
  { id: "social", nameAr: "التكامل الاجتماعي", nameEn: "Social Integration", color: "#B9733D", icon: "users" },
  { id: "safety", nameAr: "الأمن والسلامة", nameEn: "Security & Safety", color: "#8B5E8A", icon: "shield" },
  { id: "governance", nameAr: "الحوكمة الفعّالة", nameEn: "Effective Governance", color: "#073F32", icon: "landmark" },
];

export const trackById = (id: string) => TRACKS.find((t) => t.id === id);
