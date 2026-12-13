import { AboutPage } from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ar", "about");

export default function Page() {
  return <AboutPage locale="ar" />;
}
