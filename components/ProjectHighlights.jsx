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
    value: "On Request",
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
  <h2 className="text-2xl font-bold mt-6">
    Sobha Aurelia Bangalore: Premium Homes in Sarjapur
  </h2>

  <p>
    <IntLink href="/about"><strong>Sobha Aurelia</strong></IntLink> by <ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink> is a proposed premium residential development in <ExtLink href="https://en.wikipedia.org/wiki/Sarjapur"><strong>Sarjapur</strong></ExtLink>, <ExtLink href="https://en.wikipedia.org/wiki/Bangalore"><strong>Bangalore</strong></ExtLink>, planned across <IntLink href="/master-plan"><strong>approximately 25 acres</strong></IntLink>. The project is expected to offer <IntLink href="/floor-plan"><strong>2, 3, and 4 BHK apartments</strong></IntLink>, with an estimated development of <strong>around 1,400 residential units</strong> and prices starting from <IntLink href="/price"><strong>₹1.2 Cr*</strong></IntLink>. Its scale and proposed configuration are intended to create a spacious residential community for homebuyers looking for modern living in one of Southeast Bangalore's established growth corridors.
  </p>

  <p>
    The planned development is expected to combine residential spaces with landscaped areas, internal infrastructure, and shared <IntLink href="/amenities">lifestyle amenities</IntLink>. With different apartment configurations, Sobha Aurelia may cater to a range of household requirements, from smaller families looking for practical layouts to larger families seeking additional bedrooms and generous living areas.
  </p>

  <p>
    At the current stage, the project is still under development and some details should be treated as provisional. The indicative possession timeline is <strong>December 2032</strong>, but the final schedule will depend on statutory approvals, project progress, construction, and the official project documentation. Apartment dimensions, tower configurations, floor plans, pricing, amenities, and other specifications may also be revised before the project reaches its final approved form.
  </p>

  <h2 className="text-2xl font-bold">
    Sobha Aurelia Location in Sarjapur
  </h2>

  <p>
    One of the key aspects of <strong>Sobha Aurelia</strong> is its proposed <IntLink href="/location"><strong>location in Sarjapur</strong></IntLink>, an important residential and employment corridor in <strong>Southeast Bangalore</strong>. Sarjapur has experienced significant residential development over the years, supported by its connectivity to employment districts, educational institutions, healthcare facilities, retail destinations, and other everyday conveniences.
  </p>

  <p>
    For prospective buyers, the location is therefore an important part of understanding the project. The value and practicality of a residential development depend not only on the apartment itself but also on its surrounding infrastructure, road connectivity, nearby social facilities, and access to major employment areas.
  </p>

  <p>
    Sobha Aurelia is planned within this broader Sarjapur residential market, where new communities continue to emerge alongside established neighbourhoods. Buyers evaluating the project may therefore wish to consider both the proposed development and the wider infrastructure available around Sarjapur.
  </p>

  <h2 className="text-2xl font-bold">
    Proposed Apartment Configurations
  </h2>

  <p>
    Sobha Aurelia is expected to include <IntLink href="/floor-plan"><strong>2, 3, and 4 BHK apartments</strong></IntLink>, providing multiple configuration options for different household requirements.
  </p>

  <p>
    The proposed <strong>2 BHK apartments</strong> may be suitable for smaller families, couples, and buyers who prefer a relatively compact home with essential living spaces. The <strong>3 BHK apartments</strong> are expected to provide additional room for families requiring more bedrooms, work-from-home space, or flexible areas for guests and daily activities.
  </p>

  <p>
    The larger <strong>4 BHK residences</strong> are intended for buyers looking for more expansive homes with additional private and common living areas. The suitability of each configuration will ultimately depend on the final apartment sizes, layouts, specifications, and pricing released by the developer.
  </p>

  <h2 className="text-2xl font-bold">
    Planned Community Development
  </h2>

  <p>
    With an estimated land parcel of <strong>around 25 acres</strong>, the proposed development has scope for a planned residential community rather than a standalone apartment building. The overall site planning may incorporate residential towers, landscaped zones, internal roads, open areas, recreational spaces, and common facilities.
  </p>

  <p>
    The final distribution of these components will depend on the approved <IntLink href="/master-plan">master plan</IntLink> and project documentation. As the development progresses, buyers should refer to officially released plans and approvals when evaluating the actual open spaces, amenities, tower arrangements, apartment sizes, and other project specifications.
  </p>

  <h2 className="text-2xl font-bold">
    Expected Possession Timeline
  </h2>

  <p>
    The currently indicated possession timeline for Sobha Aurelia is <strong>December 2032</strong>. Since the project is still at an early stage, this timeline should be considered indicative until the project receives the required approvals and the developer publishes the applicable statutory and project documentation.
  </p>

  <p>
    Construction schedules can change depending on approvals, development milestones, and other project-related factors. Buyers should verify the officially registered possession date and other contractual details before making a purchase decision.
  </p>

  <h2 className="text-2xl font-bold">
    Information Buyers Should Verify
  </h2>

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
      </div>
    </section>
  );
}
