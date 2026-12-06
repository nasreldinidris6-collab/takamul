import type { Indicator } from "@/lib/types";

export const INDICATORS: Indicator[] = [
  { id: "ind-01", nameAr: "نسبة إنجاز المحفظة", trackId: "governance", unit: "٪", baseline: 0, target: 72, actual: 54, verified: true, period: "Q3-2027", source: "منصة تكامل", betterIs: "higher" },
  { id: "ind-02", nameAr: "الاستثمار المنفّذ", trackId: "economic", unit: "م ر.س", baseline: 0, target: 780, actual: 312, verified: true, period: "2027", source: "تقارير الجهات", betterIs: "higher" },
  { id: "ind-03", nameAr: "الوظائف المستحدثة", trackId: "economic", unit: "وظيفة", baseline: 0, target: 4500, actual: 1820, verified: false, period: "2027", source: "تقديرات تجريبية", betterIs: "higher" },
  { id: "ind-04", nameAr: "رضا المستفيدين عن الخدمات", trackId: "quality", unit: "٪", baseline: 71, target: 85, actual: 78, verified: true, period: "Q3-2027", source: "استطلاع تجريبي", betterIs: "higher" },
  { id: "ind-05", nameAr: "كفاءة استهلاك المياه", trackId: "sustainability", unit: "٪ خفض", baseline: 0, target: 18, actual: 7.5, verified: true, period: "2027", source: "بيانات المياه", betterIs: "higher" },
  { id: "ind-06", nameAr: "زمن استجابة الحوادث", trackId: "safety", unit: "دقيقة", baseline: 11, target: 7, actual: 9, verified: true, period: "Q3-2027", source: "الدفاع المدني", betterIs: "lower" },
  { id: "ind-07", nameAr: "نسبة الخدمات الرقمية", trackId: "governance", unit: "٪", baseline: 42, target: 95, actual: 68, verified: true, period: "2027", source: "منصة تكامل", betterIs: "higher" },
  { id: "ind-08", nameAr: "المساحات الخضراء للفرد", trackId: "quality", unit: "م²/فرد", baseline: 3.1, target: 6.5, actual: 3.9, verified: false, period: "2027", source: "تقدير أمانة", betterIs: "higher" },
  { id: "ind-09", nameAr: "التغطية التعليمية للمراحل", trackId: "social", unit: "٪", baseline: 88, target: 97, actual: 92, verified: true, period: "2027", source: "تعليم الخرج", betterIs: "higher" },
  { id: "ind-10", nameAr: "نسبة المعوقات المغلقة في الموعد", trackId: "governance", unit: "٪", baseline: 0, target: 80, actual: 62, verified: true, period: "Q3-2027", source: "منصة تكامل", betterIs: "higher" },
];
