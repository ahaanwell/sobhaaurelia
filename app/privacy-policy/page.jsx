import { JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import PrivacyPolicyPage from "./PrivacyPolicyPage";

const PATH = "/privacy-policy";
const TITLE = "Sobha Aurelia Privacy Policy – How We Use Your Data";
const DESCRIPTION =
  "What www.sobhaaurelia.com collects when you enquire about Sobha Aurelia, why, who it is shared with, and how to access or delete it.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: ["Sobha Aurelia privacy policy", "sobhaaurelia.com privacy", "Sobha Aurelia data protection"],
});

const schema = pageSchema({
  path: PATH,
  name: "Privacy Policy",
  title: TITLE,
  description: DESCRIPTION,
  withProject: false,
  dateModified: "2026-10-07",
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <PrivacyPolicyPage />
    </>
  );
}
