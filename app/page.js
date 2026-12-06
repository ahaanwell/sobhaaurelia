import { HOME_DESCRIPTION, HOME_TITLE, JsonLd, buildMetadata, pageSchema } from "@/lib/seo";
import AboutSObhaLimited from "@/components/AboutSobhaLimited";
import AmenitiesSection from "@/components/AmenitiesSection";
import BlogSection from "@/components/BlogsSection";
import EMICalculator from "@/components/Emicalculator";
import FaqSection from "@/components/FaqSection";
import FloorPlanSection from "@/components/FloorPlanSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import MasterPlanSection from "@/components/MasterPlanSection";
import PriceListSection from "@/components/PriceListSection";
import ProjectHighlights from "@/components/ProjectHighlights";
import RERAApprovals from "@/components/ReraApprovals";
import TopHospitals from "@/components/TopHospitals";
import TopSchools from "@/components/TopSchools";
import TopShoppingMalls from "@/components/TopShoppingMalls";
import TopSobhaProjects from "@/components/TopSobhaProjects";
import WhyInvest from "@/components/WhyInvest";
import BangaloreSection from "@/components/BangaloreSection";
import MullurSection from "@/components/MullurSection";
const KEYWORDS = [
  "Sobha Aurelia",
  "Sobha Aurelia Mullur",
  "Sobha Aurelia Sarjapur Road",
  "Sobha Aurelia new launch",
  "Sobha Aurelia pre launch",
  "Sobha Aurelia price",
  "Sobha Aurelia brochure download",
  "Sobha Aurelia RERA",
  "Sobha Aurelia possession date",
  "Sobha new project Sarjapur",
  "Sobha upcoming project Bangalore 2026",
  "luxury apartments Sarjapur Road",
  "new launch apartments Sarjapur Road",
];

export const metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: KEYWORDS,
});

// Keep these questions and answers in sync with components/FaqSection.jsx for FAQ metadata.
const FAQS = [
  ["Where is Sobha Aurelia located?", "Sobha Aurelia is proposed in Sarjapur, Bangalore, a prominent residential corridor with connectivity to major employment hubs, educational institutions, healthcare facilities, shopping areas and important road networks. See the Sobha Aurelia location page for details."],
  ["What BHK configurations are planned at Sobha Aurelia?", "Sobha Aurelia is planned to offer 2, 3 and 4 BHK apartments, with 2 BHK prices expected from ₹1.2 Cr*. These configurations are intended to provide options for different family sizes, lifestyle preferences and space requirements."],
  ["How large is the Sobha Aurelia project?", "The proposed Sobha Aurelia development covers approximately 25 acres in Sarjapur, with around 1,400 apartments planned. The large land parcel is planned as a sizeable residential community with apartments and associated common spaces."],
  ["What is the proposed possession date of Sobha Aurelia?", "The currently indicated possession timeline for Sobha Aurelia is December 2032. The actual possession commitment will be governed by the registered project timeline, applicable approvals and the terms specified in the final Agreement for Sale."],
  ["Does Sobha Aurelia offer Vastu-oriented apartment planning?", "The project information describes Sobha Aurelia apartments as incorporating Vastu principles along with practical space planning for contemporary family living. Buyers should verify the specific Vastu features and apartment layouts against the final floor plans and official project documents."],
  ["Why is Sarjapur a suitable location for working professionals?", "Sarjapur provides access to several important employment and technology destinations across Bangalore. The location connects with the Sarjapur IT corridor, Outer Ring Road, Whitefield and Electronic City, making it relevant for professionals working across different business and technology hubs."],
  ["What should buyers verify before booking Sobha Aurelia?", "Before booking an apartment, buyers should review the latest RERA information, approved plans, project specifications, apartment area, payment schedule, Agreement for Sale, applicable charges and possession timeline. The final details of the selected apartment, tower and project phase should always be checked against the relevant official documentation, including the Karnataka RERA portal. For more answers, see the Sobha Aurelia FAQ, or contact our team for the latest details."],
];

const homeSchema = pageSchema({
  path: "/",
  name: "Home",
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  faqs: FAQS,
  extra: [
    {
      "@type": "ItemList",
      name: "Top Sobha Projects in Bangalore",
      itemListElement: ["Sobha One World", "Sobha Liora", "Sobha Hennur", "Sobha Neopolis", "Sobha Madison Heights"].map(
        (name, i) => ({ "@type": "ListItem", position: i + 1, name })
      ),
    },
  ],
});

export default function Home() {
  return (
    <>
    <JsonLd data={homeSchema} />
    <HeroSection/>
    <ProjectHighlights/>
    <PriceListSection/>
    <EMICalculator/>
    <FloorPlanSection/>
    <MasterPlanSection/>
    <AmenitiesSection/>
    <GallerySection/>
    <LocationSection/>
    <MullurSection/>
    <BangaloreSection/>
    <WhyInvest/>
    <RERAApprovals/>
    <AboutSObhaLimited/>
    <TopSobhaProjects/>
    <TopHospitals/>
    <TopSchools/>
    <TopShoppingMalls/>
    <FaqSection/>
    <BlogSection/>
    </>
  );
}
