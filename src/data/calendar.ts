import type { CalendarEvent } from "@/lib/types";

export const CALENDAR: CalendarEvent[] = [
  { id: "c-01", titleAr: "اجتماع اللجنة التوجيهية الربعي", date: "2027-11-05", type: "meeting" },
  { id: "c-02", titleAr: "افتتاح المرحلة الأولى — كورنيش عين فرزان", date: "2027-12-15", type: "launch", relatedProjectId: "p-004" },
  { id: "c-03", titleAr: "عرض تقرير الأثر الربعي لسمو المحافظ", date: "2027-11-12", type: "meeting" },
  { id: "c-04", titleAr: "إنجاز 50% من أعمال الطريق الدائري الشمالي", date: "2027-11-30", type: "milestone", relatedProjectId: "p-001" },
  { id: "c-05", titleAr: "اعتماد المرحلة الثانية — الطاقة الشمسية", date: "2027-11-15", type: "approval", relatedProjectId: "p-014" },
  { id: "c-06", titleAr: "إطلاق منصة التمور الإلكترونية", date: "2027-11-15", type: "launch", relatedProjectId: "p-015" },
  { id: "c-07", titleAr: "زيارة ميدانية — المنطقة الصناعية", date: "2027-11-22", type: "visit", relatedProjectId: "p-003" },
  { id: "c-08", titleAr: "اجتماع تنسيقي — الجهات الأمنية", date: "2027-11-08", type: "meeting" },
];
