/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import FloorPlanClient from "@/components/FloorPlanClient";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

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

function FloorPlanPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Floor Plan"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Sobha Aurelia Floor Plan
          </h1>
          <DownloadActions/>
          <div className="space-y-6 text-gray-800 mt-6">
  <p>
    The <strong>Sobha Aurelia Floor Plan</strong> provides an overview of the proposed <IntLink href="/apartments">apartment layouts</IntLink> at this residential development in <ExtLink href="https://en.wikipedia.org/wiki/Sarjapur"><strong>Sarjapur</strong></ExtLink>, <ExtLink href="https://en.wikipedia.org/wiki/Bangalore"><strong>Bangalore</strong></ExtLink>. Developed by <ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink>, <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink> is planned over <IntLink href="/master-plan"><strong>approximately 25 acres</strong></IntLink> and is expected to offer <strong>2, 3 and 4 BHK apartments</strong> for different household requirements, with 2 BHK prices expected from <IntLink href="/price"><strong>₹1.2 Cr*</strong></IntLink>.
  </p>

  <p>
    The development is currently associated with approximately <strong>1,400 proposed residential units</strong>, although this figure remains tentative. The proposed possession timeline is <strong>December 2032</strong>.
  </p>

  <p>
    Studying the floor plan can help prospective buyers understand the arrangement of bedrooms, living areas, kitchen, bathrooms, balconies and circulation spaces. It can also help families compare different configurations before evaluating a particular apartment.
  </p>

  <p>
    Since final apartment measurements have not been specified in the available project information, buyers should refer to the developer's official floor plans when they are released, and check the approved plans on the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink> once the project is registered.
  </p>

  <h2 className="text-2xl font-bold">Sobha Aurelia Floor Plan Overview</h2>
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
  <p>
    A residential floor plan provides a visual representation of how the internal areas of an apartment are arranged. It generally shows the positioning of bedrooms, living and dining spaces, kitchen, bathrooms, balconies and internal circulation areas.
  </p>

  <p>
    Sobha Aurelia is proposed with <strong>2, 3 and 4 BHK configurations</strong>, giving prospective buyers multiple options based on family size, lifestyle preferences and space requirements.
  </p>

  <p>
    At present, the available project information confirms the proposed configurations but does not provide verified <IntLink href="/carpet-area-vs-super-built-up-area"><strong>carpet areas or super built-up areas</strong></IntLink> or individual room dimensions. These measurements should therefore be checked against the official floor plans and project documents once they are released.
  </p>

  <h2 className="text-2xl font-bold">2 BHK Apartment Floor Plan at Sobha Aurelia</h2>

  <p>
    The proposed 2 BHK configuration is intended for households that require two bedrooms along with essential shared living spaces. A typical arrangement may include two bedrooms, a living and dining area, kitchen, bathrooms, balconies and connecting circulation spaces.
  </p>

  <p>
    The way these areas are positioned can have a significant effect on the usability of the home. For example, the connection between the kitchen and dining area can influence everyday convenience, while the placement of bedrooms can affect privacy.
  </p>

  <p>
    A 2 BHK may be suitable for smaller families or buyers who do not require additional bedrooms. However, the actual floor plan should be reviewed carefully before making a decision.
  </p>

  <h3 className="text-xl font-bold">Points to Check in a 2 BHK Layout</h3>

  <p>
    When evaluating the final 2 BHK floor plan, buyers can consider:
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Bedroom size and practical furniture placement</li>
    <li>Kitchen layout and available working area</li>
    <li>Relationship between private and common spaces</li>
    <li>Balcony position and access</li>
    <li>Natural light and ventilation</li>
    <li>Bathroom location and internal movement</li>
    <li>Actual carpet area compared with the advertised overall area</li>
  </ul>

  <p>
    The usable space within the apartment should be considered alongside the total stated apartment area.
  </p>

  <h2 className="text-2xl font-bold">3 BHK Apartment Floor Plan at Sobha Aurelia</h2>

  <p>
    The proposed 3 BHK configuration provides an additional bedroom compared with the 2 BHK option. This can give families greater flexibility as household requirements change over time.
  </p>

  <p>
    The third bedroom could potentially be used as a children's bedroom, guest room, study or home office, depending on the family's requirements. The position of this room within the apartment can also influence privacy and movement between different spaces.
  </p>

  <h3 className="text-xl font-bold">Space Planning in a 3 BHK Apartment</h3>

  <p>
    When comparing 3 BHK layouts, buyers should look beyond the number of bedrooms and examine how the complete apartment is organised.
  </p>

  <p>
    The relationship between the living room, dining area, kitchen and bedrooms can affect everyday functionality. Buyers may also want to compare the size of the third bedroom with the other bedrooms and consider wardrobe placement, door clearance and window positioning.
  </p>

  <p>
    The officially issued floor plan will provide the appropriate reference for understanding the actual dimensions and intended arrangement of each space.
  </p>

  <h2 className="text-2xl font-bold">4 BHK Apartment Floor Plan at Sobha Aurelia</h2>

  <p>
    The proposed 4 BHK configuration is designed for households that require four bedrooms and a greater amount of residential space. It may appeal to larger families, multi-generational households or buyers who want additional rooms for guests, work or other activities.
  </p>

  <p>
    With more rooms within the apartment, the arrangement of private and shared spaces becomes particularly important. Bedroom positioning, bathroom access, kitchen placement and circulation can all influence the overall usability of the home.
  </p>

  <h3 className="text-xl font-bold">Factors to Consider in a 4 BHK Layout</h3>

  <p>
    Before choosing a 4 BHK apartment, buyers should review:
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Location and privacy of the primary bedroom</li>
    <li>Position and accessibility of the additional bedrooms</li>
    <li>Size and arrangement of living and dining areas</li>
    <li>Kitchen dimensions and potential storage space</li>
    <li>Balcony locations and access</li>
    <li>Bathroom placement</li>
    <li>Carpet area in relation to super built-up area</li>
    <li>Overall circulation between private and common spaces</li>
  </ul>

  <p>
    These factors can help buyers determine whether the proposed layout is appropriate for their household and long-term requirements.
  </p>

  <h2 className="text-2xl font-bold">Understanding Sobha Aurelia Apartment Area Measurements</h2>

  <p>
    Different area measurements can appear in residential property documentation. Understanding the distinction between them is useful when comparing apartment layouts and evaluating the effective value of a property.
  </p>

  <h3 className="text-xl font-bold">Carpet Area</h3>

  <p>
    Carpet area generally refers to the usable floor area within the apartment, subject to the applicable regulatory definition and exclusions. It provides a useful indication of the space available for everyday use compared with the overall saleable area.
  </p>

  <h3 className="text-xl font-bold">Built-Up Area</h3>

  <p>
    Built-up area generally includes the carpet area along with applicable wall areas and other structural components included under the relevant measurement method.
  </p>

  <h3 className="text-xl font-bold">Super Built-Up Area</h3>

  <p>
    Super built-up area can include the built-up area together with a proportionate allocation of common areas, depending on the project's applicable measurement methodology.
  </p>

  <p>
    Buyers should always use the definitions and measurements provided in the official project documents when comparing Sobha Aurelia apartment sizes. Exact area calculations should not be assumed until the developer releases the final specifications.
  </p>

  <h2 className="text-2xl font-bold">How to Choose the Right Sobha Aurelia Floor Plan</h2>

  <p>
    Selecting between a 2, 3 and 4 BHK apartment should be based on more than the number of bedrooms. Household size, furniture requirements, privacy, usable floor area and future space requirements can all influence the decision.
  </p>

  <p>
    A <strong>2 BHK</strong> may work well for buyers who need two bedrooms and efficiently arranged common spaces. A <strong>3 BHK</strong> offers an additional room that can accommodate children, guests, work-from-home requirements or changing family needs. A <strong>4 BHK</strong> provides four bedrooms and may be more suitable for larger or multi-generational households.
  </p>

  <h3 className="text-xl font-bold">Other Floor Plan Factors to Review</h3>

  <p>
    Before finalising an apartment, buyers should also examine the orientation of the unit, window locations, ventilation, <IntLink href="/which-apartment-facing-is-best-for-natural-light-and-ventilation">natural-light access</IntLink>, balcony positioning and service areas.
  </p>

  <p>
    The location of the apartment within the building can also influence factors such as views, privacy, access and proximity to common facilities. These considerations, together with the verified carpet area and final room dimensions, can provide a more complete picture of the apartment than the BHK designation alone.
  </p>

  <p>
    The final Sobha Aurelia floor plans should therefore be reviewed from the developer's official project documents before making a purchase decision.
  </p>
</div>
        </div>
      </main>
    </>
  );
}

export default FloorPlanPage;
