import { HomePage } from "@/components/pages/HomePage";
import { alternatesFor } from "@/lib/metadata";

export const metadata = { alternates: alternatesFor("en", "home") };

export default function Page() {
  return <HomePage locale="en" />;
}
