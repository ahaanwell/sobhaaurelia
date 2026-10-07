/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";

const amenitiesData = [
  { id: 1,  name: "Gymnasium",           image: "./images/gym.svg",    alt: "Gymnasium" },
  { id: 2,  name: "Swimming Pool",       image: "./images/swm.svg",    alt: "Swimming Pool" },
  { id: 3,  name: "Yoga Pavilion",       image: "./images/yoga.svg",   alt: "Yoga Pavilion" },
  { id: 4,  name: "Video Door Phone",    image: "./images/videos.svg", alt: "Video Door Phone" },
  { id: 5,  name: "Kids Activity Zone",  image: "./images/kids.svg",   alt: "Kids Activity Zone" },
  { id: 6,  name: "Mini Theater",        image: "./images/mine.svg",   alt: "Mini Theater" },
  { id: 7,  name: "Aerobics Room",       image: "./images/tennis.svg", alt: "Aerobics Room" },
  { id: 8,  name: "Indoor Games Room",   image: "./images/chess.svg",  alt: "Indoor Games Room" },
  { id: 9,  name: "Club House",          image: "./images/disco-ball.svg", alt: "Club House" },
  { id: 10, name: "Dance/Music",         image: "./images/dance.svg",  alt: "Dance/Music" },
  { id: 11, name: "24/7 CCTV Monitoring",image: "./images/cctv.svg",   alt: "24/7 CCTV Monitoring" },
  { id: 12, name: "Jogging Track",       image: "./images/jog.svg",    alt: "Jogging Track" },
];

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="amenities-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Amenities
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>The proposed <IntLink href="/amenities"><strong>amenities at Sobha Aurelia</strong></IntLink> are expected to contribute to its positioning as a premium residential community in <ExtLink href="https://en.wikipedia.org/wiki/Sarjapur"><strong>Sarjapur</strong></ExtLink>, Bangalore. However, the <strong>official and final amenity list has not yet been released</strong> in the available project information.</p>

  <p>The clubhouse, recreational areas, landscaped spaces, fitness facilities and other community features will need to be confirmed through the developer's official brochure, approved <IntLink href="/master-plan">master plan</IntLink> and final amenity layout. Until these documents are available, the facilities described below should be treated as <strong>indicative possibilities rather than confirmed amenities</strong>.</p>
</div>
        <ul
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 lg:gap-4"
          aria-label="Sobha Aurelia amenities"
        >
          {amenitiesData.map((item) => (
            <li
              key={item.id}
              className="flex flex-col items-center justify-between w-full h-[150px] lg:h-[180px] shadow-[0_4px_10px_rgba(0,0,0,0.15)] p-3 rounded-xl hover:border hover:border-gray-300 hover:shadow-md transition-all duration-300 bg-white"
            >
              <div className="w-full flex-1 flex items-center justify-center p-3 h-[60%]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-[90%] object-contain"
                  loading="lazy"
                 
                />
              </div>

              <p className="text-center text-sm text-gray-700 font-light leading-tight pb-1">
                {item.name}
              </p>
            </li>
          ))}
        </ul>
        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Clubhouse</h3>

  <p>A <ExtLink href="https://en.wikipedia.org/wiki/Clubhouse">clubhouse</ExtLink> can function as the central indoor community space within a large residential development. It may provide residents with areas for social gatherings, recreation, fitness and other community activities.</p>

  <p>The final Sobha Aurelia clubhouse design could include indoor recreation spaces, fitness facilities and multipurpose community areas. However, its size, specifications and exact facilities should be verified against the official project documents once released.</p>

  <h3 className="text-xl font-bold">Fitness and Wellness Facilities</h3>

  <p>Fitness facilities can form an important part of a premium apartment community by giving residents access to exercise facilities within the development itself.</p>

  <p><strong>Sobha Aurelia</strong> may include a dedicated <strong>gymnasium or fitness zone</strong>, subject to the final amenity plan. Outdoor fitness areas could also be incorporated into the landscaped spaces. The equipment, floor area and other wellness facilities will depend on the approved design.</p>

  <h3 className="text-xl font-bold">Swimming Pool</h3>

  <p>A <ExtLink href="https://en.wikipedia.org/wiki/Swimming_pool">swimming pool</ExtLink> can provide residents with a dedicated space for recreation, relaxation and leisure activities.</p>

  <p>If included in the final Sobha Aurelia amenity plan, the pool area may be integrated with the surrounding recreational and landscape zones. Details such as the pool size, children's pool, changing facilities and associated features should be confirmed once the official amenity specifications are published.</p>

  <h3 className="text-xl font-bold">Children's Play Areas</h3>

  <p>Family-oriented residential communities often provide dedicated outdoor spaces where children can play within a controlled residential environment.</p>

  <p>Sobha Aurelia may include children's play areas as part of its proposed landscape planning. The final site plan should establish the location, size, play equipment and safety features associated with these spaces.</p>

  <h3 className="text-xl font-bold">Landscaped Open Spaces</h3>

  <p>With the proposed development spread across <IntLink href="/master-plan"><strong>approximately 25 acres</strong></IntLink>, landscaping could form an important component of the overall community design.</p>

  <p>Potential outdoor spaces may include lawns, gardens, shaded pedestrian paths and seating areas. These spaces can provide residents with opportunities to spend time outdoors and enjoy quieter areas within the community.</p>

  <p>The exact extent of landscaped and green areas will need to be confirmed from the approved master plan.</p>

  <h3 className="text-xl font-bold">Indoor Recreation Spaces</h3>

  <p>Indoor amenities can provide alternative recreational options when outdoor activities are less convenient because of weather or other conditions.</p>

  <p>The final development could potentially include spaces such as indoor games areas, table tennis facilities, multipurpose rooms or community rooms. These facilities should <strong>not be considered confirmed Sobha Aurelia amenities</strong> unless they appear in the developer's official amenity list.</p>

  <h3 className="text-xl font-bold">Sports Facilities</h3>

  <p>Outdoor sports infrastructure can add recreational value to a large residential community and provide residents with options for regular physical activity.</p>

  <p>Depending on the final land allocation, Sobha Aurelia could potentially accommodate facilities for activities such as badminton, basketball, tennis or other recreational sports. The actual sports facilities will be determined by the approved amenity plan and should be verified from official project documentation.</p>

  <h3 className="text-xl font-bold">Walking and Recreation Spaces</h3>

  <p>Pedestrian-friendly areas can help connect residential buildings with landscaped zones, amenities and other common facilities.</p>

  <p>Walking paths may be incorporated into the internal planning of Sobha Aurelia, allowing residents to move between different parts of the community without depending entirely on vehicles. The final landscape and master plan will determine the actual pedestrian network.</p>

  <h3 className="text-xl font-bold">Security and Safety Infrastructure</h3>

  <p>Security arrangements are expected to be an important consideration for a residential development of this scale, with <strong>around 1,400 proposed homes</strong>.</p>

  <p>The final project may incorporate controlled access points, security personnel, visitor management and monitoring systems. However, the exact security infrastructure, surveillance arrangements and access-control systems should be confirmed through the project's official specifications.</p>

  <h3 className="text-xl font-bold">Parking and Internal Transportation</h3>

  <p>Parking facilities will be an important consideration for prospective buyers, particularly across the different <IntLink href="/floor-plan">2, 3 and 4 BHK configurations</IntLink>.</p>

  <p>The final project plan should clarify the number and allocation of parking spaces, including provisions associated with individual apartments and visitor parking. Buyers should also review the location of parking areas in relation to the residential towers and common facilities.</p>

  <h3 className="text-xl font-bold">Power Backup</h3>

  <p>Power backup provisions may be planned for common areas and essential building services within the development.</p>

  <p>The final specifications should clearly establish the extent of backup support, including whether backup is available for individual apartments, lifts, lighting, security systems and other common facilities. These details should be verified from the official project documentation.</p>

  <h3 className="text-xl font-bold">Amenities for Different Age Groups</h3>

  <p>A large residential community can potentially provide facilities designed around the requirements of different age groups.</p>

  <p>Children may benefit from dedicated play areas, while adults could use fitness and sports facilities. Senior residents may prefer landscaped gardens, walking paths and quieter seating areas for relaxation and social interaction.</p>

  <p>How these requirements will ultimately be addressed at Sobha Aurelia will depend on the final amenity plan released by the developer.</p>

  <h3 className="text-xl font-bold">Final Amenity Information</h3>

  <p>The amenities discussed above are based on the type of facilities that may be considered for a premium residential development of this scale. They should <strong>not be treated as a confirmed list of Sobha Aurelia amenities</strong> until the developer releases the official brochure, approved amenity plan and related project documents.</p>

  <p>Prospective buyers should verify the final facilities, specifications, locations and applicable provisions directly from the official project documentation, including the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink>, before making a purchase decision. For the latest brochure, please <IntLink href="/contact">contact our team</IntLink>.</p>
</div>
      </div>
    </section>
  );
}