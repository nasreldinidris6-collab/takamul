import type { Entity } from "@/lib/types";

export const ENTITIES: Entity[] = [
  { id: "e-khrj-mun", nameAr: "بلدية محافظة الخرج", type: "municipal", trackIds: ["infrastructure", "quality"], representativeAr: "ممثل تجريبي", activeProjects: 9, compliance: 92 },
  { id: "e-moi", nameAr: "وزارة الداخلية — فرع المنطقة", type: "govt", trackIds: ["safety", "governance"], representativeAr: "ممثل تجريبي", activeProjects: 3, compliance: 78 },
  { id: "e-moh", nameAr: "الشؤون الصحية بالخرج", type: "govt", trackIds: ["quality", "social"], representativeAr: "ممثل تجريبي", activeProjects: 6, compliance: 85 },
  { id: "e-moe", nameAr: "تعليم الخرج", type: "govt", trackIds: ["social", "quality"], representativeAr: "ممثل تجريبي", activeProjects: 7, compliance: 88 },
  { id: "e-mewa", nameAr: "البيئة والمياه والزراعة", type: "govt", trackIds: ["sustainability", "economic"], representativeAr: "ممثل تجريبي", activeProjects: 5, compliance: 74 },
  { id: "e-roads", nameAr: "الهيئة العامة للطرق", type: "govt", trackIds: ["infrastructure"], representativeAr: "ممثل تجريبي", activeProjects: 4, compliance: 70 },
  { id: "e-tourism", nameAr: "هيئة السياحة", type: "govt", trackIds: ["quality", "economic"], representativeAr: "ممثل تجريبي", activeProjects: 3, compliance: 65 },
  { id: "e-industry", nameAr: "وزارة الصناعة والثروة المعدنية", type: "govt", trackIds: ["economic"], representativeAr: "ممثل تجريبي", activeProjects: 2, compliance: 60 },
  { id: "e-sports", nameAr: "وزارة الرياضة", type: "govt", trackIds: ["quality", "social"], representativeAr: "ممثل تجريبي", activeProjects: 2, compliance: 80 },
  { id: "e-hrsd", nameAr: "الموارد البشرية والتنمية الاجتماعية", type: "govt", trackIds: ["social"], representativeAr: "ممثل تجريبي", activeProjects: 3, compliance: 82 },
  { id: "e-civd", nameAr: "الدفاع المدني بالخرج", type: "govt", trackIds: ["safety"], representativeAr: "ممثل تجريبي", activeProjects: 2, compliance: 90 },
  { id: "e-investor", nameAr: "شركاء القطاع الخاص", type: "private", trackIds: ["economic", "quality"], representativeAr: "—", activeProjects: 4, compliance: 55 },
  { id: "e-chamber", nameAr: "غرفة الخرج التجارية", type: "ngo", trackIds: ["economic"], representativeAr: "ممثل تجريبي", activeProjects: 2, compliance: 68 },
  { id: "e-university", nameAr: "جامعة الأمير سطام بن عبدالعزيز", type: "academic", trackIds: ["quality", "social", "governance"], representativeAr: "ممثل تجريبي", activeProjects: 3, compliance: 86 },
  { id: "e-emirate", nameAr: "إمارة منطقة الرياض — محافظة الخرج", type: "govt", trackIds: ["governance"], representativeAr: "ممثل تجريبي", activeProjects: 2, compliance: 95 },
  { id: "e-pmo", nameAr: "مكتب إدارة المشروع (PMO)", type: "govt", trackIds: ["governance"], representativeAr: "ممثل تجريبي", activeProjects: 1, compliance: 98 },
];

export const entityById = (id: string) => ENTITIES.find((e) => e.id === id);
