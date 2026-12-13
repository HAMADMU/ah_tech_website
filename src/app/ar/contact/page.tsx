import { ContactPage } from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ar", "contact");

export default function Page() {
  return <ContactPage locale="ar" />;
}
