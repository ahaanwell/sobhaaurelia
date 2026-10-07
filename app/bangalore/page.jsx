import BlogSection from "@/components/BlogsSection";
import { DEFAULT_IMAGE_ALT, IMAGES, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import BangalorePage from "./BangalorePage";

const PATH = "/bangalore";
const TITLE = "Top 5 Sobha Projects in Bangalore & Sobha Aurelia Sarjapur";
const DESCRIPTION =
  "Bengaluru buyer's guide: Sobha's top projects (One World, Liora, Hennur, Neopolis, Madison Heights) compared with Sobha Aurelia, Sarjapur.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "Sobha Aurelia Bangalore",
    "Sobha projects in Bangalore",
    "top Sobha projects Bangalore",
    "Sobha new launch Bangalore",
    "Sobha One World",
    "Sobha Liora",
    "Sobha Hennur",
    "Sobha Neopolis",
    "Sobha Madison Heights",
    "living in Bangalore",
    "apartments in Sarjapur Bangalore",
  ],
  images: [{ ...IMAGES.banner, alt: DEFAULT_IMAGE_ALT }],
});

const TOP_PROJECTS = [
  "Sobha One World",
  "Sobha Liora",
  "Sobha Hennur",
  "Sobha Neopolis",
  "Sobha Madison Heights",
];

const FAQS = [
  ["Which part of Bangalore is Sobha Aurelia in?", "Sobha Aurelia is in Sarjapur, in the south-east of the city, with Sarjapur Road linking it to the Outer Ring Road."],
  ["How much does a home at Sobha Aurelia cost?", "Prices at Sobha Aurelia are expected to start at ₹1.2 Cr*. Ask our team for the latest price sheet."],
  ["What are the top Sobha projects in Bangalore right now?", "Five widely compared projects are Sobha One World near Hoskote, Sobha Liora in Whitefield, Sobha Hennur in North Bangalore, Sobha Neopolis on Panathur Road and Sobha Madison Heights near Electronic City. Sobha Aurelia in Sarjapur is the newest addition."],
  ["Which Sobha project in Bangalore has the lowest starting price?", "Among the projects on this page, Sobha Madison Heights near Electronic City has the lowest stated starting price, at ₹70 Lakhs."],
  ["Why do people choose Bengaluru for buying a home?", "Buyers are drawn by the city's large technology job market, mild climate, wide choice of schools and hospitals, a growing metro network and neighbourhoods to suit most budgets."],
];

const schema = pageSchema({
  path: PATH,
  name: "Bangalore",
  title: TITLE,
  description: DESCRIPTION,
  faqs: FAQS,
  extra: [
    {
      "@type": "ItemList",
      name: "Top Sobha Projects in Bangalore",
      itemListElement: TOP_PROJECTS.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
    },
    {
      "@type": "City",
      name: "Bangalore",
      alternateName: "Bengaluru",
      sameAs: "https://en.wikipedia.org/wiki/Bangalore",
      containedInPlace: { "@type": "State", name: "Karnataka" },
    },
  ],
});

export default function page() {
  return (
    <>
      <JsonLd data={schema} />
      <BangalorePage faqs={FAQS} />
      <BlogSection/>
    </>
  );
}
