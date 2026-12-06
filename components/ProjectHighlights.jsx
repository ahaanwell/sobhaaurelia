/* eslint-disable react/no-unescaped-entities */

import {
  FaBuilding,
  FaRupeeSign,
  FaVectorSquare,
  FaDoorOpen,
  FaLayerGroup,
  FaCity,
  FaHelmetSafety,
  FaCertificate,
  FaCalendarDay,
} from "react-icons/fa6";
import { MdApartment } from "react-icons/md";
import { ExtLink, IntLink } from "./SeoLinks";

const highlights = [
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Project Type",
    value: "Apartment",
  },
  {
    icon: <FaRupeeSign className="text-3xl text-primary" />,
    label: "Starting Price",
    value: "₹ 1.2 Cr* Onwards",
  },
  {
    icon: <MdApartment className="text-3xl text-primary" />,
    label: "Unit Type",
    value: "2, 3 & 4 BHK",
  },
  {
    icon: <FaVectorSquare className="text-3xl text-primary" />,
    label: "Unit Sizes",
    value: "1,200–2,680 sq. ft.",
  },
  {
    icon: <FaDoorOpen className="text-3xl text-primary" />,
    label: "Project Status",
    value: "New Launch",
  },
  {
    icon: <FaLayerGroup className="text-3xl text-primary" />,
    label: "Land Area",
    value: "25 Acres",
  },
  {
    icon: <FaCity className="text-3xl text-primary" />,
    label: "Total Units",
    value: "1400 Units",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Floor Structure",
    value: "On Request",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "No Of Towers",
    value: "On Request",
  },
  {
    icon: <FaHelmetSafety className="text-3xl text-primary" />,
    label: "Builder",
    value: "Sobha Group",
  },
  {
    icon: <FaCertificate className="text-3xl text-primary" />,
    label: "Rera No",
    value: "Coming Soon",
  },
  {
    icon: <FaCalendarDay className="text-3xl text-primary" />,
    label: "Possession",
    value: "Dec 2032",
  },
];

export default function ProjectHighlights() {
  return (
    <section
      id="project-highlights"
      aria-labelledby="highlights-heading"
      className="w-full bg-white pt-8 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="Sobha Aurelia project highlights"
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl px-1 sm:px-5 py-3 sm:py-5 flex items-start gap-1 sm:gap-4 hover:shadow-sm transition-shadow duration-300"
            >
              <div aria-hidden="true" className="mt-1 flex-shrink-0">
                {item.icon}
              </div>

              <div>
                <p className="text-sm text-gray-500 leading-tight mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-gray-800 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-6 text-gray-800">
  <div className="space-y-4">
    <h2 className="text-2xl font-bold mt-6 text-center">
    Sobha Aurelia Bangalore: Premium Homes in Mullur, Sarjapur Road
  </h2>

  <p>
    <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink> by <ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink> is a proposed premium residential development in <b>Mullur</b>, <IntLink href="https://www.sobhaaurelia.com/sarjapur"><strong>Sarjapur Road</strong></IntLink>, <ExtLink href="https://en.wikipedia.org/wiki/Bangalore"><strong>Bangalore</strong></ExtLink>, planned across approximately 25 acres. The project is expected to offer 2, 3, and 4 BHK apartments, with an estimated development of <strong>around 1,400 residential units</strong> and prices starting from <IntLink href="/price"><strong>₹1.2 Cr*</strong></IntLink>. Its scale and proposed configuration are intended to create a spacious residential community for homebuyers looking for modern living in one of Southeast Bangalore's established growth corridors.
  </p>

  <p>
    The planned development is expected to combine residential spaces with landscaped areas, internal infrastructure, and shared lifestyle amenities. With different apartment configurations, Sobha Aurelia may cater to a range of household requirements, from smaller families looking for practical layouts to larger families seeking additional bedrooms and generous living areas.
  </p>

  <p>
    At the current stage, the project is still under development and some details should be treated as provisional. The indicative possession timeline is <strong>December 2032</strong>, but the final schedule will depend on statutory approvals, project progress, construction, and the official project documentation. Apartment dimensions, tower configurations, floor plans, pricing, amenities, and other specifications may also be revised before the project reaches its final approved form.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
      Unit Details
  </h3>
   <ul className="list-disc space-y-2 pl-6">
    <li><strong>2 BHK:</strong> 1,200 to 1,300 sq. ft. | ₹1.2 Cr* onwards</li>
    <li><strong>3 BHK:</strong> 1,600 to 1,900 sq. ft. | ₹1.6 Cr* onwards</li>
    <li><strong>4 BHK:</strong> 2,100 to 2,680 sq. ft. | ₹2.1 Cr* onwards</li>
   </ul>
   <p className="text-sm">Prices are indicative and subject to the developer's official price list and cost sheet.</p>
  </div>

  <div className="space-y-4 text-gray-800">
  <h3 className="text-xl font-bold">USPs: Why Should You Buy an Apartment in Sobha Aurelia?</h3>

  <p><strong>Sobha Aurelia</strong> is a premium residential project by Sobha Limited, located in Mullur, Sarjapur Road, Bangalore. Spread across 25 acres, the gated community is planned with 8 high-rise towers, landscaped open spaces, modern amenities, and spacious 2, 3, and 4 BHK apartments.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>25-acre gated community:</strong> Features 8 residential towers and approximately 1,400 planned apartments with landscaped gardens and central green spaces.</li>
    <li><strong>High-rise towers:</strong> Planned with a 2B+G+30 floor structure, offering elevated homes while retaining more open space at ground level.</li>
    <li><strong>Spacious 2, 3 and 4 BHK apartments:</strong> Proposed apartment sizes range from approximately 1,200 to 2,680 sq. ft. to suit different family needs.</li>
    <li><strong>25,000 sq. ft. clubhouse:</strong> Planned facilities include a swimming pool, gym, yoga pavilion, mini theatre, indoor games room, and aerobics room.</li>
    <li><strong>Lifestyle amenities:</strong> Dedicated fitness, sports, and recreational spaces are planned for residents of different age groups.</li>
    <li><strong>Landscaped open spaces:</strong> Central greens, gardens, and walking areas are designed to support outdoor activities and community living.</li>
    <li><strong>Family-friendly environment:</strong> Planned recreational areas and open spaces provide opportunities for children, adults, and senior residents.</li>
    <li><strong>Mullur, Sarjapur Road location:</strong> Offers access to Sarjapur Main Road, nearby social infrastructure, and major IT hubs across the Sarjapur–ORR–Whitefield corridor.</li>
    <li><strong>Developed by Sobha Limited:</strong> The project comes from an established real estate developer with experience in residential construction.</li>
  </ul>
</div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
    Sobha Aurelia Location in Sarjapur
  </h3>

  <p>
    One of the key aspects of <strong>Sobha Aurelia</strong> is its proposed location in Sarjapur, an important residential and employment corridor in <strong>Southeast Bangalore</strong>. Sarjapur has experienced significant residential development over the years, supported by its connectivity to employment districts, educational institutions, healthcare facilities, retail destinations, and other everyday conveniences.
  </p>

  <p>
    For prospective buyers, the location is therefore an important part of understanding the project. The value and practicality of a residential development depend not only on the apartment itself but also on its surrounding infrastructure, road connectivity, nearby social facilities, and access to major employment areas.
  </p>

  <p>
    Sobha Aurelia is planned within this broader Sarjapur residential market, where <IntLink href="/upcoming-projects-in-sarjapur">new communities continue to emerge</IntLink> alongside established neighbourhoods. Buyers evaluating the project may therefore wish to consider both the proposed development and the wider infrastructure available around Sarjapur.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
    Proposed Apartment Configurations
  </h3>

  <p>
    Sobha Aurelia is expected to include <strong>2, 3, and 4 BHK apartments</strong>, providing multiple configuration options for different household requirements.
  </p>

  <p>
    The proposed <strong>2 BHK apartments</strong> may be suitable for smaller families, couples, and buyers who prefer a relatively compact home with essential living spaces. The <strong>3 BHK apartments</strong> are expected to provide additional room for families requiring more bedrooms, work-from-home space, or flexible areas for guests and daily activities.
  </p>

  <p>
    The larger <strong>4 BHK residences</strong> are intended for buyers looking for more expansive homes with additional private and common living areas. The suitability of each configuration will ultimately depend on the final apartment sizes, layouts, specifications, and pricing released by the developer.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
    Planned Community Development
  </h3>

  <p>
    With an estimated land parcel of <strong>around 25 acres</strong>, the proposed development has scope for a planned residential community rather than a standalone apartment building. The overall site planning may incorporate residential towers, landscaped zones, internal roads, open areas, recreational spaces, and common facilities.
  </p>

  <p>
    The final distribution of these components will depend on the approved master plan and project documentation. As the development progresses, buyers should refer to officially released plans and approvals when evaluating the actual open spaces, amenities, tower arrangements, apartment sizes, and other project specifications.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
    Expected Possession Timeline
  </h3>

  <p>
    The currently indicated <IntLink href="/possession-date">possession timeline</IntLink> for Sobha Aurelia is <strong>December 2032</strong>. Since the project is still at an early stage, this timeline should be considered indicative until the project receives the required approvals and the developer publishes the applicable statutory and project documentation.
  </p>

  <p>
    <IntLink href="/construction-update">Construction schedules</IntLink> can change depending on approvals, development milestones, and other project-related factors. Buyers should verify the officially registered possession date and other contractual details before making a purchase decision.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
    Information Buyers Should Verify
  </h3>

  <p>
    As Sobha Aurelia is a proposed development, not every project detail should be treated as final at this stage. Information such as the estimated unit count, land area, apartment configurations, pricing, tower structure, floor plans, amenities, possession schedule, and RERA registration should be checked against official documentation, including the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink>, as it becomes available.
  </p>

  <p>
    The currently discussed figures include approximately <strong>25 acres of land, around 1,400 residential units, 2, 3, and 4 BHK apartments, and an indicative December 2032 possession timeline</strong>. These details may be updated as the project moves through approvals and formal registration.
  </p>

  <p>
    For prospective buyers, it is important to distinguish between preliminary project information and details confirmed through approved plans, statutory records, and official agreements. Checking the latest documentation before booking or making any financial commitment can help ensure that the information being considered reflects the project's approved and registered status.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
      Key Project Dates
  </h3>
   <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Pre-Launch and Booking:</strong> November 2026 (Anticipated)
    </li>
    <li>
    <strong>Proposed Project Launch:</strong> January 2027
    </li>
    <li>
      <strong>Proposed Completion Date:</strong> December 2032
    </li>
   </ul>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
      RERA
  </h3>
  <p>
    Sobha Aurelia <IntLink href="/rera">RERA registration details</IntLink> are subject to approval by the Karnataka Real Estate Regulatory Authority (K-RERA). The official RERA registration number and project details should be updated once the developer completes the registration process and receives approval. Prospective buyers are advised to check the latest RERA status and verify the registered project details before making any booking or financial commitment.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
    Reviews
  </h3>
  <p>
    <IntLink href="/reviews">Sobha Aurelia Reviews</IntLink> focus on key aspects of the upcoming residential project, including its location in Mullur, Sarjapur Road, 25-acre gated community, planned high-rise towers, and spacious 2, 3, and 4 BHK apartments. The proposed development also includes a 25,000 sq. ft. clubhouse, landscaped open spaces, and lifestyle amenities. Homebuyers evaluating Sobha Aurelia should review verified customer feedback, official project specifications, pricing details, and construction updates before making a purchase decision.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
    Brochure
  </h3>
  <p>
    <IntLink href="/brochure">Sobha Aurelia Brochure</IntLink> is expected to provide detailed information about the residential development, including its master plan, apartment floor plans, tower configuration, architectural specifications, clubhouse facilities, and planned amenities. The brochure will help prospective buyers understand the project layout, apartment options, and development features. Interested homebuyers can request the latest official brochure from the developer or an authorised sales representative.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
    Payment Plan
  </h3>
  <p>
    <IntLink href="/payment-plan">Sobha Aurelia Payment Plan</IntLink> will outline the installment schedule for purchasing an apartment, including payments at booking, agreement, construction milestones, and possession. The final payment structure will depend on the developer's approved price list and applicable project terms. Buyers should obtain the official payment schedule before confirming an apartment.
  </p>
  </div>

  <div className="space-y-4">
    <h3 className="text-xl font-bold">
      About EOI Booking
  </h3>
  <p>
    The Expression of Interest (EOI) process for Sobha Aurelia allows interested homebuyers to register their interest before the project's <IntLink href="/launch-date">official launch</IntLink>. EOI registration procedures, apartment allocation priority, applicable benefits, and <IntLink href="/are-sobha-aurelia-booking-and-eoi-amounts-refundable">refund conditions</IntLink> will depend on the developer's official announcement and terms.
  </p>
   <ul className="list-disc space-y-2 pl-6">
    <li><strong>EOI Amount:</strong> ₹5 Lakh (Refundable, subject to applicable terms and conditions).</li>
   </ul>
  </div>

</div>
      </div>
    </section>
  );
}
