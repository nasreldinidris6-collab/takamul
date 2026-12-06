export type TrackId =
  | "economic"
  | "quality"
  | "sustainability"
  | "infrastructure"
  | "social"
  | "safety"
  | "governance";

export type ProjectStatus =
  | "planned"       // قيد التخطيط
  | "active"        // قيد التنفيذ
  | "delayed"       // متأخر
  | "at_risk"       // معرّض للخطر
  | "completed"     // مكتمل
  | "on_hold";      // معلّق

export type RiskSeverity = "low" | "medium" | "high" | "critical";
export type RiskStatus =
  | "new"
  | "in_progress"
  | "coordinating"
  | "escalation_required"
  | "awaiting_decision"
  | "resolved"
  | "closed";

export type DecisionStatus =
  | "drafted"
  | "under_review"
  | "approved"
  | "implementing"
  | "completed"
  | "returned";

export interface Track {
  id: TrackId;
  nameAr: string;
  nameEn: string;
  color: string;
  icon: string;
}

export interface Entity {
  id: string;
  nameAr: string;
  nameEn?: string;
  type: "govt" | "municipal" | "private" | "ngo" | "academic";
  trackIds: TrackId[];
  representativeAr?: string;
  activeProjects?: number;
  compliance?: number; // 0-100 data update compliance
}

export interface Milestone {
  id: string;
  title: string;
  dueDate: string; // ISO
  completed: boolean;
}

export interface Project {
  id: string;
  code: string;
  nameAr: string;
  nameEn?: string;
  descriptionAr?: string;
  trackIds: TrackId[];
  leadEntityId: string;
  partnerEntityIds: string[];
  startDate: string;
  plannedEndDate: string;
  forecastEndDate?: string;
  actualEndDate?: string;
  plannedProgress: number;  // 0-100 per schedule
  actualProgress: number;   // 0-100 verified
  status: ProjectStatus;
  phase: "discovery" | "alignment" | "planning" | "enablement" | "execution" | "measurement";
  budgetApproved?: number;
  budgetSpent?: number;
  location: { lat: number; lng: number; areaAr: string };
  milestones: Milestone[];
  lastUpdate: string;
  verified: boolean;
  priority: "normal" | "high" | "strategic";
}

export interface Initiative {
  id: string;
  nameAr: string;
  trackIds: TrackId[];
  stage: "discovery" | "alignment" | "planning" | "enablement" | "execution" | "measurement";
  ownerEntityId: string;
  kpiAr: string;
  dueDate: string;
}

export interface Risk {
  id: string;
  titleAr: string;
  descriptionAr: string;
  projectId?: string;
  entityId: string;
  severity: RiskSeverity;
  status: RiskStatus;
  openedDate: string;
  dueDate?: string;
  ownerAr: string;
}

export interface Decision {
  id: string;
  titleAr: string;
  summaryAr: string;
  status: DecisionStatus;
  requestedDate: string;
  dueDate: string;
  relatedProjectIds: string[];
  requestingEntityId: string;
  implementationOwnerAr?: string;
}

export interface Indicator {
  id: string;
  nameAr: string;
  trackId: TrackId;
  unit: string;
  baseline: number | null;
  target: number | null;
  actual: number | null;
  verified: boolean;
  period: string;
  source: string;
  betterIs: "higher" | "lower";
}

export interface Achievement {
  id: string;
  titleAr: string;
  descriptionAr: string;
  dateAchieved: string;
  projectId?: string;
  entityId: string;
  trackIds: TrackId[];
  verified: boolean;
  evidenceCount: number;
  beneficiaries?: number;
}

export interface CalendarEvent {
  id: string;
  titleAr: string;
  date: string;
  type: "milestone" | "meeting" | "approval" | "launch" | "visit";
  relatedProjectId?: string;
}
