"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FolderKanban, Lightbulb, Building2, Map as MapIcon,
  AlertTriangle, Gavel, Trophy, Presentation, CalendarDays,
} from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", labelAr: "لوحة القيادة", Icon: LayoutDashboard },
  { href: "/projects", labelAr: "محفظة المشاريع", Icon: FolderKanban },
  { href: "/initiatives", labelAr: "المبادرات", Icon: Lightbulb },
  { href: "/achievements", labelAr: "المنجزات", Icon: Trophy },
  { href: "/map", labelAr: "الخارطة المكانية", Icon: MapIcon },
  { href: "/entities", labelAr: "الجهات الشريكة", Icon: Building2 },
  { href: "/risks", labelAr: "المعوّقات", Icon: AlertTriangle },
  { href: "/decisions", labelAr: "القرارات والتوجيهات", Icon: Gavel },
  { href: "/briefing", labelAr: "وضع العرض", Icon: Presentation },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex lg:w-64 shrink-0 flex-col border-l border-brand-border bg-white">
      <div className="px-5 py-5 border-b border-brand-border">
        <Logo size="md" />
      </div>
      <nav className="flex-1 overflow-y-auto py-3">
        <ul className="space-y-1 px-3">
          {NAV.map(({ href, labelAr, Icon }) => {
            const active = pathname === href || (href !== "/" && pathname?.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.92rem] font-medium transition-colors",
                    active
                      ? "bg-brand-green-900 text-white shadow-soft"
                      : "text-brand-ink hover:bg-brand-ivory"
                  )}
                >
                  <Icon size={18} strokeWidth={active ? 2.4 : 2} />
                  <span>{labelAr}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="px-5 py-4 border-t border-brand-border text-[0.72rem] text-brand-muted leading-relaxed">
        منصة تكامل — نسخة تجريبية<br />
        جميع الأرقام لأغراض العرض فقط.
      </div>
    </aside>
  );
}
