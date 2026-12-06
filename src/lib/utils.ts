import clsx, { ClassValue } from "clsx";

export const cn = (...args: ClassValue[]) => clsx(args);

export const fmt = {
  num(n: number | null | undefined, digits = 0) {
    if (n == null || Number.isNaN(n)) return "—";
    return new Intl.NumberFormat("ar-SA", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(n);
  },
  pct(n: number | null | undefined, digits = 0) {
    if (n == null || Number.isNaN(n)) return "—";
    return `${fmt.num(n, digits)}٪`;
  },
  money(n: number | null | undefined) {
    if (n == null) return "—";
    if (n >= 1_000_000) return `${fmt.num(n / 1_000_000, 1)} م ر.س`;
    if (n >= 1_000) return `${fmt.num(n / 1_000, 1)} ألف ر.س`;
    return `${fmt.num(n)} ر.س`;
  },
  date(iso: string) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("ar-SA-u-ca-gregory", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return iso;
    }
  },
  dateShort(iso: string) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("ar-SA-u-ca-gregory", {
        month: "short",
        day: "numeric",
      });
    } catch {
      return iso;
    }
  },
};

export const daysBetween = (aISO: string, bISO: string) => {
  const a = new Date(aISO).getTime();
  const b = new Date(bISO).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
};
