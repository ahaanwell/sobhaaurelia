import { JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import AboutPage from "./AboutPage";

const PATH = "/about";
const TITLE = "Sobha Aurelia Sarjapur – Project & Developer Overview";
const DESCRIPTION =
  "What Sobha Aurelia is, who builds it and who runs this site: close to 1,400 homes on ~25 acres in Sarjapur, from ₹1.2 Cr*, handover Dec 2032.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "about Sobha Aurelia",
    "Sobha Aurelia Sarjapur",
    "Sobha Limited",
    "Sobha Limited Bangalore",
    "Sobha Aurelia project details",
    "Sobha new launch Sarjapur",
  ],
});

const schema = pageSchema({
  path: PATH,
  name: "About",
  title: TITLE,
  description: DESCRIPTION,
  type: "AboutPage",
  extra: [
    {
      "@type": "Organization",
      name: "Sobha Limited",
      url: "https://www.sobha.com/",
      sameAs: ["https://en.wikipedia.org/wiki/Sobha_(company)"],
    },
  ],
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <AboutPage />
    </>
  );
}
