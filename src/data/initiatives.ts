import type { Initiative } from "@/lib/types";

export const INITIATIVES: Initiative[] = [
  { id: "i-01", nameAr: "مبادرة توطين الوظائف في القطاع الصناعي", trackIds: ["economic", "social"], stage: "execution", ownerEntityId: "e-hrsd", kpiAr: "عدد الوظائف الموطّنة", dueDate: "2028-06-30" },
  { id: "i-02", nameAr: "ترشيد استهلاك المياه في المرافق", trackIds: ["sustainability"], stage: "measurement", ownerEntityId: "e-mewa", kpiAr: "نسبة الترشيد السنوية", dueDate: "2027-12-31" },
  { id: "i-03", nameAr: "تعزيز السياحة التراثية", trackIds: ["quality", "economic"], stage: "planning", ownerEntityId: "e-tourism", kpiAr: "عدد الزوار السنوي", dueDate: "2028-12-31" },
  { id: "i-04", nameAr: "رفع جودة الخدمات الصحية الأولية", trackIds: ["quality", "social"], stage: "execution", ownerEntityId: "e-moh", kpiAr: "رضا المستفيدين", dueDate: "2028-03-31" },
  { id: "i-05", nameAr: "تحسين السلامة المرورية", trackIds: ["safety"], stage: "execution", ownerEntityId: "e-moi", kpiAr: "معدل الحوادث", dueDate: "2028-05-31" },
  { id: "i-06", nameAr: "حوكمة البيانات الحكومية المحلية", trackIds: ["governance"], stage: "enablement", ownerEntityId: "e-pmo", kpiAr: "اكتمال نموذج البيانات", dueDate: "2027-12-31" },
  { id: "i-07", nameAr: "جودة البيئة الحضرية", trackIds: ["sustainability", "quality"], stage: "alignment", ownerEntityId: "e-khrj-mun", kpiAr: "مؤشر جودة الهواء", dueDate: "2028-10-31" },
  { id: "i-08", nameAr: "تمكين ريادة الأعمال", trackIds: ["economic"], stage: "execution", ownerEntityId: "e-chamber", kpiAr: "عدد المنشآت الناشئة", dueDate: "2028-07-31" },
  { id: "i-09", nameAr: "تحسين كفاءة الطاقة", trackIds: ["sustainability", "infrastructure"], stage: "planning", ownerEntityId: "e-mewa", kpiAr: "خفض الاستهلاك", dueDate: "2029-06-30" },
  { id: "i-10", nameAr: "تأهيل الشباب لسوق العمل", trackIds: ["social", "economic"], stage: "execution", ownerEntityId: "e-hrsd", kpiAr: "الخريجون المتوظفون", dueDate: "2028-04-30" },
  { id: "i-11", nameAr: "تعزيز الدمج للأشخاص ذوي الإعاقة", trackIds: ["social"], stage: "execution", ownerEntityId: "e-hrsd", kpiAr: "خدمات متاحة", dueDate: "2028-03-31" },
  { id: "i-12", nameAr: "توسيع المساحات الخضراء", trackIds: ["sustainability", "quality"], stage: "execution", ownerEntityId: "e-khrj-mun", kpiAr: "م² للفرد", dueDate: "2028-12-31" },
  { id: "i-13", nameAr: "تحسين خدمات البلدية الرقمية", trackIds: ["governance", "quality"], stage: "enablement", ownerEntityId: "e-khrj-mun", kpiAr: "خدمات رقمية 100%", dueDate: "2028-09-30" },
  { id: "i-14", nameAr: "جاهزية الطوارئ والاستجابة", trackIds: ["safety"], stage: "execution", ownerEntityId: "e-civd", kpiAr: "زمن الاستجابة", dueDate: "2028-05-31" },
  { id: "i-15", nameAr: "تطوير قطاع التمور", trackIds: ["economic", "sustainability"], stage: "execution", ownerEntityId: "e-mewa", kpiAr: "صادرات التمور", dueDate: "2028-12-31" },
  { id: "i-16", nameAr: "استقطاب استثمارات نوعية", trackIds: ["economic"], stage: "alignment", ownerEntityId: "e-industry", kpiAr: "حجم الاستثمارات", dueDate: "2029-09-30" },
  { id: "i-17", nameAr: "تحسين النقل العام", trackIds: ["infrastructure", "quality"], stage: "planning", ownerEntityId: "e-khrj-mun", kpiAr: "الخطوط التشغيلية", dueDate: "2028-11-30" },
  { id: "i-18", nameAr: "رفع كفاءة التعليم العام", trackIds: ["social"], stage: "execution", ownerEntityId: "e-moe", kpiAr: "مؤشرات التعلم", dueDate: "2028-08-31" },
];
