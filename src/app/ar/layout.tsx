import { RootShell } from "@/components/layout/RootShell";
import { rootMetadata } from "@/lib/metadata";
import "../globals.css";

export { viewport } from "@/components/layout/RootShell";
export const metadata = rootMetadata("ar");

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="ar">{children}</RootShell>;
}
