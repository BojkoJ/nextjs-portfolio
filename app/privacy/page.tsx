import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";
import { PRIVACY_PATH } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy · Jan Bojko",
  description:
    "How personal data is processed on the portfolio of Jan Bojko: contact form, hosting, cookies and your GDPR rights.",
  alternates: { canonical: PRIVACY_PATH },
};

export default function Page() {
  return <PrivacyPage />;
}
