import type { Achievement } from "@/lib/types";

export const ACHIEVEMENTS: Achievement[] = [
  { id: "a-01", titleAr: "افتتاح جسر تقاطع الملك عبدالعزيز", descriptionAr: "تم افتتاح الجسر وتخفيف الاختناق المروري بنحو 35%.", dateAchieved: "2027-10-10", projectId: "p-020", entityId: "e-roads", trackIds: ["infrastructure"], verified: true, evidenceCount: 6, beneficiaries: 150000 },
  { id: "a-02", titleAr: "افتتاح مكتبة الخرج العامة الحديثة", descriptionAr: "مكتبة بسعة 450 كرسي قراءة وخدمات رقمية كاملة.", dateAchieved: "2027-09-02", projectId: "p-021", entityId: "e-moe", trackIds: ["quality", "social"], verified: true, evidenceCount: 5, beneficiaries: 80000 },
  { id: "a-03", titleAr: "زراعة 60 ألف شجرة في المرحلة الأولى", descriptionAr: "اكتمال زراعة 60 ألف شجرة من أصل 120 ألف.", dateAchieved: "2027-09-30", projectId: "p-007", entityId: "e-mewa", trackIds: ["sustainability"], verified: true, evidenceCount: 8 },
  { id: "a-04", titleAr: "تشغيل المرحلة الأولى من شبكة المياه", descriptionAr: "استبدال 42 كم من الشبكات القديمة.", dateAchieved: "2027-09-01", projectId: "p-002", entityId: "e-mewa", trackIds: ["infrastructure"], verified: true, evidenceCount: 4 },
  { id: "a-05", titleAr: "إطلاق تجريبي لمنصة البيانات الموحّدة", descriptionAr: "ربط 11 جهة حكومية بالمنصة التجريبية.", dateAchieved: "2027-09-15", projectId: "p-009", entityId: "e-pmo", trackIds: ["governance"], verified: true, evidenceCount: 3 },
  { id: "a-06", titleAr: "تشغيل 50% من الإنارة الذكية", descriptionAr: "تم استبدال إنارة 14 شارعاً رئيسياً.", dateAchieved: "2027-10-01", projectId: "p-017", entityId: "e-khrj-mun", trackIds: ["infrastructure", "sustainability"], verified: true, evidenceCount: 5 },
  { id: "a-07", titleAr: "تخريج الدفعة الأولى من حاضنة الأعمال", descriptionAr: "تخريج 28 رائد أعمال من حاضنة الدفعة الأولى.", dateAchieved: "2027-10-18", projectId: "p-010", entityId: "e-chamber", trackIds: ["economic"], verified: false, evidenceCount: 2 },
  { id: "a-08", titleAr: "تدشين مركز العمليات الأمنية المشترك", descriptionAr: "ربط 4 جهات في مركز واحد.", dateAchieved: "2027-10-05", projectId: "p-027", entityId: "e-moi", trackIds: ["safety", "governance"], verified: true, evidenceCount: 3 },
];
