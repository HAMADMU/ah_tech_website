import { BriefcaseBusiness, Building2, CodeXml, Gauge, RefreshCw, Rocket, type LucideIcon } from "lucide-react";
import type { ServiceId } from "@/lib/data";

export const serviceIcons: Record<ServiceId, LucideIcon> = {
  business: BriefcaseBusiness,
  corporate: Building2,
  landing: Rocket,
  redesign: RefreshCw,
  custom: CodeXml,
  optimisation: Gauge,
};
