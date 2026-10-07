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
const KEYWORDS = [
  "Sobha Aurelia",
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

// Mirrors the questions shown in components/FaqSection.jsx, minus the Vastu and BHK
// questions, since floor plan features and configurations may change.
const FAQS = [
  ["Where is Sobha Aurelia located?", "Sobha Aurelia is proposed in Sarjapur, south-east Bangalore, a residential corridor with access to IT hubs, schools, hospitals and major roads."],
  ["How large is the Sobha Aurelia project?", "The development covers approximately 25 acres in Sarjapur, with around 1,400 apartments planned."],
  ["What is the proposed possession date of Sobha Aurelia?", "Handover is currently indicated for December 2032. The binding date will be the one in the RERA registration and the Agreement for Sale."],
  ["Why is Sarjapur a suitable location for working professionals?", "Sarjapur connects to the Sarjapur IT corridor, the Outer Ring Road, Whitefield and Electronic City, so it suits people working across several tech hubs."],
  ["What should buyers verify before booking Sobha Aurelia?", "Check the RERA details, approved plans, specifications, payment schedule, Agreement for Sale, all charges and the possession date in the official documents."],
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
    <WhyInvest/>
    <BangaloreSection/>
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
