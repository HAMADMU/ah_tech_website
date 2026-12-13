import { RootShell } from "@/components/layout/RootShell";
import { rootMetadata } from "@/lib/metadata";
import "../globals.css";

export { viewport } from "@/components/layout/RootShell";
export const metadata = rootMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
