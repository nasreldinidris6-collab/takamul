import { PROJECTS } from "@/data/projects";
import { INITIATIVES } from "@/data/initiatives";
import { ENTITIES } from "@/data/entities";
import { RISKS } from "@/data/risks";
import { DECISIONS } from "@/data/decisions";
import { ACHIEVEMENTS } from "@/data/achievements";
import { TRACKS } from "@/data/tracks";
import type { Project, ProjectStatus, TrackId } from "./types";

// ---- Portfolio aggregates -----------------------------------------------

export const portfolioProgress = () => {
  if (PROJECTS.length === 0) return { planned: 0, actual: 0 };
  const w = PROJECTS.map((p) => (p.priority === "strategic" ? 3 : p.priority === "high" ? 2 : 1));
  const sumW = w.reduce((a, b) => a + b, 0);
  const planned = PROJECTS.reduce((a, p, i) => a + p.plannedProgress * w[i], 0) / sumW;
  const actual = PROJECTS.reduce((a, p, i) => a + p.actualProgress * w[i], 0) / sumW;
  return { planned: +planned.toFixed(1), actual: +actual.toFixed(1) };
};

export const countByStatus = () => {
  const counts: Record<ProjectStatus, number> = {
    planned: 0, active: 0, delayed: 0, at_risk: 0, completed: 0, on_hold: 0,
  };
  PROJECTS.forEach((p) => { counts[p.status]++; });
  return counts;
};

export const budgetTotals = () => {
  const approved = PROJECTS.reduce((a, p) => a + (p.budgetApproved ?? 0), 0);
  const spent = PROJECTS.reduce((a, p) => a + (p.budgetSpent ?? 0), 0);
  return { approved, spent, utilization: approved > 0 ? (spent / approved) * 100 : 0 };
};

export const trackProgress = () =>
  TRACKS.map((t) => {
    const ps = PROJECTS.filter((p) => p.trackIds.includes(t.id));
    if (ps.length === 0) return { track: t, planned: 0, actual: 0, count: 0 };
    const planned = ps.reduce((a, p) => a + p.plannedProgress, 0) / ps.length;
    const actual = ps.reduce((a, p) => a + p.actualProgress, 0) / ps.length;
    return { track: t, planned: +planned.toFixed(1), actual: +actual.toFixed(1), count: ps.length };
  });

export const monthlyTrend = () => {
  // Synthesized quarterly cumulative trend from demo data snapshot.
  return [
    { period: "ر 1 ٢٠٢٧", planned: 10, actual: 8 },
    { period: "ر 2 ٢٠٢٧", planned: 24, actual: 20 },
    { period: "ر 3 ٢٠٢٧", planned: 42, actual: 36 },
    { period: "ر 4 ٢٠٢٧", planned: 58, actual: 52 },
    { period: "ر 1 ٢٠٢٨", planned: 72, actual: 65 },
    { period: "ر 2 ٢٠٢٨", planned: 84, actual: 78 },
  ];
};

export const upcomingMilestones = (limit = 6) => {
  const items: { projectId: string; title: string; dueDate: string; nameAr: string }[] = [];
  PROJECTS.forEach((p) => {
    p.milestones.forEach((m) => {
      if (!m.completed) items.push({ projectId: p.id, title: m.title, dueDate: m.dueDate, nameAr: p.nameAr });
    });
  });
  return items.sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, limit);
};

export const entityCompliance = () =>
  ENTITIES.map((e) => ({
    nameAr: e.nameAr,
    compliance: e.compliance ?? 0,
    activeProjects: e.activeProjects ?? 0,
  })).sort((a, b) => b.activeProjects - a.activeProjects);

export const openRisks = () => RISKS.filter((r) => r.status !== "closed" && r.status !== "resolved");
export const criticalRisks = () => openRisks().filter((r) => r.severity === "critical" || r.severity === "high");

export const pendingDecisions = () =>
  DECISIONS.filter((d) => d.status === "drafted" || d.status === "under_review" || d.status === "returned");

export const attentionItems = () => {
  const items: {
    id: string;
    type: "risk" | "decision" | "delay" | "escalation";
    titleAr: string;
    detailAr: string;
    severityAr: string;
    severityClass: string;
    dueDate?: string;
    href?: string;
  }[] = [];

  criticalRisks().slice(0, 3).forEach((r) => {
    items.push({
      id: r.id, type: "risk", titleAr: r.titleAr, detailAr: r.descriptionAr,
      severityAr: r.severity === "critical" ? "حرج" : "عالٍ",
      severityClass: r.severity === "critical" ? "bg-status-crit text-white pulse-crit" : "bg-status-risk text-white",
      dueDate: r.dueDate,
      href: r.projectId ? `/projects/${r.projectId}` : "/risks",
    });
  });

  pendingDecisions().slice(0, 3).forEach((d) => {
    items.push({
      id: d.id, type: "decision", titleAr: d.titleAr, detailAr: d.summaryAr,
      severityAr: "ينتظر قراراً",
      severityClass: "bg-brand-gold-600 text-white",
      dueDate: d.dueDate,
      href: "/decisions",
    });
  });

  const delayed = PROJECTS.filter((p) => p.status === "delayed" && p.priority !== "normal").slice(0, 3);
  delayed.forEach((p) => {
    items.push({
      id: p.id, type: "delay", titleAr: `تأخر: ${p.nameAr}`,
      detailAr: `الإنجاز الفعلي ${p.actualProgress}٪ مقابل مخطط ${p.plannedProgress}٪`,
      severityAr: "متأخر",
      severityClass: "bg-status-warn text-white",
      href: `/projects/${p.id}`,
    });
  });

  return items;
};

export const geoDistribution = () =>
  PROJECTS.map((p) => ({
    id: p.id, nameAr: p.nameAr, status: p.status,
    lat: p.location.lat, lng: p.location.lng, areaAr: p.location.areaAr,
    trackId: p.trackIds[0] as TrackId,
    progress: p.actualProgress,
  }));

export const kpis = () => {
  const prog = portfolioProgress();
  const status = countByStatus();
  const budget = budgetTotals();
  return {
    progressPlanned: prog.planned,
    progressActual: prog.actual,
    variance: +(prog.actual - prog.planned).toFixed(1),
    totalProjects: PROJECTS.length,
    activeProjects: status.active,
    delayedProjects: status.delayed,
    atRiskProjects: status.at_risk,
    completedProjects: status.completed,
    totalInitiatives: INITIATIVES.length,
    totalEntities: ENTITIES.length,
    verifiedAchievements: ACHIEVEMENTS.filter((a) => a.verified).length,
    openRisks: openRisks().length,
    criticalRisks: criticalRisks().length,
    pendingDecisions: pendingDecisions().length,
    budgetApproved: budget.approved,
    budgetSpent: budget.spent,
    budgetUtilization: +budget.utilization.toFixed(1),
  };
};

export const statusLabel = (s: ProjectStatus) =>
  ({ planned: "قيد التخطيط", active: "قيد التنفيذ", delayed: "متأخر", at_risk: "معرّض للخطر", completed: "مكتمل", on_hold: "معلّق" }[s]);

export const statusColor = (s: ProjectStatus) =>
  ({ planned: "#718078", active: "#1A8A68", delayed: "#D29A2C", at_risk: "#C85C3C", completed: "#086348", on_hold: "#4A5A52" }[s]);

export const phaseLabel = (p: Project["phase"]) =>
  ({ discovery: "الاستكشاف", alignment: "المواءمة", planning: "التخطيط", enablement: "التمكين", execution: "التنفيذ", measurement: "القياس" }[p]);
