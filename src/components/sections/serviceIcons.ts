import { BriefcaseBusiness, Building2, Gauge, RefreshCw, type LucideIcon } from "lucide-react";
import type { ServiceId } from "@/lib/data";

export const serviceIcons: Record<ServiceId, LucideIcon> = {
  business: BriefcaseBusiness,
  corporate: Building2,
  redesign: RefreshCw,
  optimisation: Gauge,
};
