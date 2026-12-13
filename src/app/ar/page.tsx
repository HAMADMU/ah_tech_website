import { HomePage } from "@/components/pages/HomePage";
import { alternatesFor } from "@/lib/metadata";

export const metadata = { alternates: alternatesFor("ar", "home") };

export default function Page() {
  return <HomePage locale="ar" />;
}
