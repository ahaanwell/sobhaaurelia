import { JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import DisclaimerPage from "./DisclaimerPage";

const PATH = "/disclaimer";
const TITLE = "Sobha Aurelia Disclaimer – Indicative Prices & Plans";
const DESCRIPTION =
  "www.sobhaaurelia.com is run by a RERA-authorised agent, not Sobha Limited. Prices, plans, images and dates shown here are indicative only.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: ["Sobha Aurelia disclaimer", "sobhaaurelia.com disclaimer", "Sobha Aurelia RERA agent"],
});

const schema = pageSchema({
  path: PATH,
  name: "Disclaimer",
  title: TITLE,
  description: DESCRIPTION,
  withProject: false,
  dateModified: "2026-10-07",
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <DisclaimerPage />
    </>
  );
}
