import type { Decision } from "@/lib/types";

export const DECISIONS: Decision[] = [
  { id: "d-01", titleAr: "اعتماد المرحلة الثانية من تمويل محطة الطاقة الشمسية", summaryAr: "طلب اعتماد تمويل 32 مليون ر.س للمرحلة الثانية.", status: "under_review", requestedDate: "2027-10-15", dueDate: "2027-11-15", relatedProjectIds: ["p-014"], requestingEntityId: "e-mewa", implementationOwnerAr: "لجنة المالية" },
  { id: "d-02", titleAr: "تمديد عقد المقاول — الطريق الدائري", summaryAr: "تمديد لمدة 60 يوماً لتعويض التأخر.", status: "drafted", requestedDate: "2027-10-20", dueDate: "2027-11-20", relatedProjectIds: ["p-001"], requestingEntityId: "e-roads" },
  { id: "d-03", titleAr: "اعتماد مواقع كاميرات المرور الذكية", summaryAr: "طلب اعتماد قائمة المواقع المقترحة (84 موقعاً).", status: "under_review", requestedDate: "2027-10-10", dueDate: "2027-11-10", relatedProjectIds: ["p-008"], requestingEntityId: "e-moi" },
  { id: "d-04", titleAr: "تشكيل لجنة متابعة تنفيذية للمنطقة الصناعية", summaryAr: "تشكيل لجنة متابعة ذات صلاحيات تنفيذية.", status: "approved", requestedDate: "2027-09-25", dueDate: "2027-10-25", relatedProjectIds: ["p-003", "p-024"], requestingEntityId: "e-industry", implementationOwnerAr: "مكتب إدارة المشروع" },
  { id: "d-05", titleAr: "تكليف جهة بتوحيد مصادر بيانات الاستثمار", summaryAr: "تكليف جهة بتجميع بيانات الاستثمار من عدة مصادر.", status: "drafted", requestedDate: "2027-10-22", dueDate: "2027-11-25", relatedProjectIds: [], requestingEntityId: "e-pmo" },
  { id: "d-06", titleAr: "اعتماد خطة افتتاح كورنيش عين فرزان المرحلة الأولى", summaryAr: "خطة الافتتاح وبرنامج المناسبات المصاحبة.", status: "under_review", requestedDate: "2027-10-18", dueDate: "2027-12-01", relatedProjectIds: ["p-004"], requestingEntityId: "e-tourism" },
  { id: "d-07", titleAr: "إطلاق منصة البيانات التنموية رسمياً", summaryAr: "اعتماد الإطلاق الرسمي بعد اكتمال الاختبارات.", status: "implementing", requestedDate: "2027-09-10", dueDate: "2027-10-30", relatedProjectIds: ["p-009"], requestingEntityId: "e-pmo", implementationOwnerAr: "مكتب إدارة المشروع" },
  { id: "d-08", titleAr: "تسريع إجراءات تسليم أرض مجمع الملاعب", summaryAr: "طلب تسريع إجراءات التسليم.", status: "returned", requestedDate: "2027-10-01", dueDate: "2027-11-01", relatedProjectIds: ["p-016"], requestingEntityId: "e-sports" },
];
