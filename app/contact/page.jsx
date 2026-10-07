import { JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import ContactPage from "./ContactPage";

const PATH = "/contact";
const TITLE = "Contact Sobha Aurelia – Brochure, Price Sheet & Site Visit";
const DESCRIPTION =
  "Call or WhatsApp +91 83174 52005 for the Sobha Aurelia price sheet, floor plans or brochure, or to book a site visit in Sarjapur. From ₹1.2 Cr*.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Aurelia contact",
    "Sobha Aurelia contact number",
    "Sobha Aurelia site visit",
    "Sobha Aurelia enquiry",
    "Sobha Aurelia brochure",
    "Sobha Aurelia Sarjapur",
  ],
});

const schema = pageSchema({
  path: PATH,
  name: "Contact",
  title: TITLE,
  description: DESCRIPTION,
  type: "ContactPage",
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <ContactPage />
    </>
  );
}
