/* eslint-disable react/no-unescaped-entities */
import { ExtLink, IntLink } from "./SeoLinks";

import FloorPlanClient from "./FloorPlanClient";

const floorPlans = [
  {
    id: 1,
    label: "2 BHK Floor Plan",
    image: "./images/2bhk-floorplan.webp",
    alt: "Sobha Aurelia 2 BHK floor plan, Sarjapur Bangalore",
  },
  {
    id: 2,
    label: "3 BHK Floor Plan",
    image: "./images/3bhk-floorplan.webp",
    alt: "Sobha Aurelia 3 BHK floor plan, Sarjapur Bangalore",
  },
  {
    id: 3,
    label: "4 BHK Floor Plan",
    image: "./images/4bhk-floorplan.webp",
    alt: "Sobha Aurelia 4 BHK floor plan, Sarjapur Bangalore",
  },
];

export default function FloorPlanSection() {
  return (
    <section
      id="floor-plan"
      aria-labelledby="floor-plan-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="floor-plan-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Floor Plan
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    The proposed <IntLink href="/floor-plan"><strong>Sobha Aurelia floor plans</strong></IntLink> are expected to include <strong>2, 3, and 4 BHK apartments</strong> across <strong>around 1,400 homes</strong> in <IntLink href="/location"><strong>Sarjapur, Bangalore</strong></IntLink>, giving prospective buyers different choices based on household size and preferred living space. The layouts are planned around practical room arrangements, comfortable movement between spaces, and a sensible division between shared and private areas.
  </p>

  <p>
    The final floor plans will provide important details about apartment dimensions, carpet area, balconies, bedrooms, bathrooms, kitchens, utility spaces, and other features. Buyers should refer to the developer's approved plans when the detailed layouts are officially released.
  </p>
</div>
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          aria-label="Sobha Aurelia floor plans"
        >
          {floorPlans.map((plan) => (
            <li
              key={plan.id}
              className="rounded overflow-hidden border border-gray-200 shadow-sm cursor-pointer"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={plan.image}
                  alt={plan.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

                <FloorPlanClient plan={plan} />
              </div>

              <div className="bg-primary text-white text-center font-semibold text-base md:text-lg py-3 px-4">
                {plan.label}
              </div>
            </li>
          ))}
        </ul>
        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">
    Sobha Aurelia Floor Plan Highlights
  </h3>

  <p>
    The proposed floor plans are expected to focus on practical space utilization and comfortable residential planning. Key features include:
  </p>

  <ol className="list-decimal space-y-2 pl-6">
    <li>2, 3, and 4 BHK apartment choices</li>
    <li><ExtLink href="https://en.wikipedia.org/wiki/Vastu_shastra">Vastu</ExtLink>-oriented residential planning</li>
    <li>Efficient utilization of the available floor area</li>
    <li>Distinct common and private living zones</li>
    <li>Functional bedroom and room arrangements</li>
    <li>Practical kitchen and utility areas</li>
    <li>Balconies connected with selected living spaces</li>
    <li>Layouts planned around contemporary family requirements</li>
  </ol>

  <h2 className="text-2xl font-bold">
    Vastu and Space-Efficient Home Planning
  </h2>

  <p>
    The proposed <strong>Sobha Aurelia</strong> layouts are expected to combine <strong>Vastu-oriented planning</strong> with the practical requirements of modern apartment living. The arrangement of different rooms is intended to create a convenient transition between common areas and private spaces while supporting comfortable daily movement.
  </p>

  <p>
    Living rooms, dining areas, kitchens, and bedrooms can be organized into clearly defined zones, allowing family members to use shared spaces while maintaining privacy in the sleeping and personal areas. The final apartment plans will determine the exact placement and dimensions of these spaces.
  </p>

  <p>
    Vastu-based considerations may form part of the residential planning approach, while the actual layouts will also need to accommodate practical requirements such as furniture placement, circulation, storage, natural light, ventilation, and everyday usability.
  </p>

  <h3 className="text-xl font-bold">
    2 BHK Floor Plan
  </h3>

  <p>
    The proposed <strong>2 BHK apartments</strong> are expected to provide a practical home configuration with two bedrooms supported by living, dining, kitchen, bathroom, balcony, and other utility spaces, depending on the final design.
  </p>

  <p>
    The living and dining area can serve as the primary shared space for residents and guests, while the bedrooms provide more private areas within the apartment. The kitchen and utility provisions are expected to support regular household activities without unnecessarily disrupting the main living areas.
  </p>

  <p>
    This configuration may be suitable for couples, smaller families, or buyers who prefer a manageable home with essential spaces arranged efficiently. The 2 BHK is expected to start from <IntLink href="/price"><strong>₹1.2 Cr*</strong></IntLink>.
  </p>

  <h3 className="text-xl font-bold">
    3 BHK Floor Plan
  </h3>

  <p>
    The proposed <strong>3 BHK apartments</strong> offer an additional bedroom compared with the 2 BHK configuration, providing greater flexibility for families that require more space.
  </p>

  <p>
    The third bedroom can be used for children, parents, guests, or as a home office, depending on the household's requirements. The living and dining areas can function as shared family spaces, while the bedroom zone provides greater separation for privacy.
  </p>

  <p>
    The final floor plan will be important for assessing the actual room dimensions, bedroom-bathroom arrangement, kitchen configuration, utility space, balcony sizes, and overall efficiency of the layout.
  </p>

  <h3 className="text-xl font-bold">
    4 BHK Floor Plan
  </h3>

  <p>
    The proposed <strong>4 BHK apartments</strong> are expected to provide the most spacious configuration among the planned apartment types at Sobha Aurelia. With four bedrooms, these homes may be appropriate for larger families or buyers who want additional rooms for guests, work, study, or other purposes.
  </p>

  <p>
    The additional rooms provide greater flexibility in assigning different functions to different parts of the home. Depending on the final layout, families may use the bedrooms for individual family members while reserving an additional room for guests, a study, or a dedicated work-from-home area.
  </p>

  <p>
    Prospective buyers should review the official 4 BHK floor plan for details such as bedroom dimensions, attached bathrooms, living and dining proportions, balconies, utility areas, storage provisions, and overall circulation once the final plans are published. Approved plans for registered projects can be checked on the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink>.
  </p>
</div>
      </div>
    </section>
  );
}