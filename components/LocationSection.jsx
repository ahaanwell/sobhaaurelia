/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import Link from "next/link";

const WIKI = "https://en.wikipedia.org/wiki/";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d124474.70438536095!2d77.788921!3d12.853963!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae72e11fe62b7f%3A0x90fb58b42c41430f!2sSarjapura%2C%20Bengaluru%2C%20Karnataka%20562125!5e0!3m2!1sen!2sin!4v1790876519496!5m2!1sen!2sin";

export default function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="w-full bg-white pt-14 px-3 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="location-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Location and Connectivity
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />

        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink> by <ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink> is proposed in <ExtLink href={`${WIKI}Sarjapur`}><strong>Sarjapur</strong></ExtLink>, <ExtLink href={`${WIKI}Bangalore`}><strong>Bangalore</strong></ExtLink>, an established residential corridor in <strong>Southeast Bangalore</strong> with access to employment districts, educational institutions, healthcare facilities, retail destinations, and major transportation routes. The project is planned on <IntLink href="/master-plan"><strong>approximately 25 acres</strong></IntLink>, and the locality has developed into a significant residential market due to its connection with several important parts of the city.
  </p>

  <p>
    Sarjapur is particularly relevant for professionals working around the <ExtLink href={`${WIKI}Outer_Ring_Road,_Bangalore`}><strong>Outer Ring Road</strong></ExtLink>, <ExtLink href={`${WIKI}Whitefield,_Bangalore`}><strong>Whitefield</strong></ExtLink>, <ExtLink href={`${WIKI}Electronic_City`}><strong>Electronic City</strong></ExtLink>, and the wider Sarjapur technology corridor. Existing road connections provide access toward East and South Bangalore, while the surrounding area continues to develop its residential and social infrastructure.
  </p>
</div>
        
        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-8">
          <div className="w-full h-95 md:h-115">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sobha Aurelia location map — Sarjapur, Bangalore"
              aria-label="Google Maps showing Sobha Aurelia location in Sarjapur, Bangalore"
            />
          </div>

          <Link
            href="/location"
            aria-label="Know more about Sobha Aurelia location in Sarjapur, Bangalore"
            className="block w-full bg-primary hover:bg-primary-dark text-white text-center font-semibold text-lg py-4 transition-colors duration-200"
          >
            Know More About Location
          </Link>
        </div>
        <div className="mt-6 space-y-6">
          <div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">
    Sobha Aurelia Location Highlights
  </h2>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Sarjapur Road:</strong> The project is planned within the Sarjapur residential corridor, providing access to the area's major road network.
    </li>
    <li>
      <strong><ExtLink href={`${WIKI}Carmelaram`}>Carmelaram</ExtLink> Railway Station:</strong> Approximately <strong>8–10 km</strong> from the broader Sarjapur Road belt.
    </li>
    <li>
      <strong>Proposed Sarjapur Metro Connectivity:</strong> Future <ExtLink href={`${WIKI}Namma_Metro`}>Namma Metro</ExtLink> infrastructure may provide an additional public transport option for the locality.
    </li>
    <li>
      <strong>Proposed <ExtLink href={`${WIKI}Dommasandra`}>Dommasandra</ExtLink> Metro Connectivity:</strong> The proposed metro alignment around Dommasandra may be approximately <strong>3–7 km</strong> from different parts of the Sarjapur corridor.
    </li>
    <li>
      <strong><ExtLink href={`${WIKI}Outer_Ring_Road,_Bangalore`}>Outer Ring Road</ExtLink>:</strong> Around <strong>13–15 km</strong> from deeper parts of the Sarjapur belt, providing access toward <ExtLink href={`${WIKI}Bellandur`}>Bellandur</ExtLink>, <ExtLink href={`${WIKI}Marathahalli`}>Marathahalli</ExtLink>, and major technology parks.
    </li>
    <li>
      <strong><ExtLink href={`${WIKI}Wipro`}>Wipro</ExtLink> SEZ:</strong> Approximately <strong>7–10 km</strong> from various residential pockets of Sarjapur.
    </li>
    <li>
      <strong>RGA Tech Park:</strong> Around <strong>8–10 km</strong> from the broader Sarjapur Road corridor.
    </li>
    <li>
      <strong><ExtLink href={`${WIKI}Electronic_City`}>Electronic City</ExtLink>:</strong> Approximately <strong>18–22 km</strong>, depending on the route and starting point.
    </li>
    <li>
      <strong><ExtLink href={`${WIKI}Whitefield,_Bangalore`}>Whitefield</ExtLink>:</strong> Around <strong>15–20 km</strong> through the connecting road network.
    </li>
    <li>
      <strong><ExtLink href="https://www.bengaluruairport.com/">Kempegowda International Airport</ExtLink>:</strong> Approximately <strong>45–50 km</strong> by road, depending on the selected route.
    </li>
    <li>
      <strong>Schools:</strong> The wider Sarjapur area has several established schools and international educational institutions.
    </li>
    <li>
      <strong>Hospitals:</strong> Residents have access to hospitals, clinics, and healthcare centres across Sarjapur Road and nearby corridors.
    </li>
  </ul>

  <p>
    These distances are indicative for the wider Sarjapur area and can vary according to the project's final access point, route selected, and traffic conditions.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">
    Sobha Aurelia Connectivity at a Glance
  </h2>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">
            Destination / Connectivity
          </th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">
            Approx. Distance
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Sarjapur Main Road</td>
          <td className="border border-gray-300 px-4 py-3">Immediate access</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Carmelaram Railway Station</td>
          <td className="border border-gray-300 px-4 py-3">8–10 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Proposed Dommasandra Metro Station</td>
          <td className="border border-gray-300 px-4 py-3">3–7 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">NH 44 / Hosur Road</td>
          <td className="border border-gray-300 px-4 py-3">8–12 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Outer Ring Road</td>
          <td className="border border-gray-300 px-4 py-3">13–15 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Wipro SEZ</td>
          <td className="border border-gray-300 px-4 py-3">7–10 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">RGA Tech Park</td>
          <td className="border border-gray-300 px-4 py-3">8–10 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">RMZ Ecoworld</td>
          <td className="border border-gray-300 px-4 py-3">12–15 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Embassy TechVillage</td>
          <td className="border border-gray-300 px-4 py-3">12–15 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Electronic City</td>
          <td className="border border-gray-300 px-4 py-3">18–22 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Whitefield</td>
          <td className="border border-gray-300 px-4 py-3">15–20 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">ITPL</td>
          <td className="border border-gray-300 px-4 py-3">18–22 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Kempegowda International Airport</td>
          <td className="border border-gray-300 px-4 py-3">45–50 km</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3 className="text-xl font-bold">
    Road Connectivity
  </h3>

  <p>
    Road access is one of the important aspects of the Sarjapur location. Sarjapur Main Road acts as a major route through the locality and connects residential neighbourhoods with the Outer Ring Road and other important corridors.
  </p>

  <p>
    The surrounding road network provides connections toward Dommasandra, <ExtLink href={`${WIKI}Varthur`}>Varthur</ExtLink>, Carmelaram, Bellandur, Whitefield, and Electronic City. <ExtLink href={`${WIKI}National_Highway_44_(India)`}><strong>NH 44</strong></ExtLink> and <ExtLink href={`${WIKI}Hosur_Road`}><strong>Hosur Road</strong></ExtLink> provide access toward South Bangalore, while the Outer Ring Road connects the area with several major employment zones.
  </p>

  <p>
    For residents of <strong>Sobha Aurelia</strong>, the availability of multiple routes can be useful depending on their daily destination. Professionals working near RGA Tech Park may use the Sarjapur corridor, while those travelling toward Bellandur or RMZ Ecoworld can connect through the ORR. Electronic City is accessible through the southern road network.
  </p>

  <h3 className="text-xl font-bold">
    Railway and Metro Connectivity
  </h3>

  <p>
    Rail and future metro infrastructure are additional factors in the area's connectivity profile. <strong>Carmelaram Railway Station</strong> serves the wider Sarjapur Road area and is approximately 8–10 km from the broader residential corridor.
  </p>

  <p>
    Proposed <ExtLink href="https://english.bmrc.co.in/">Bangalore Metro Rail Corporation (BMRCL)</ExtLink> expansion toward the Sarjapur and Dommasandra side is expected to provide another public transport option in the future. However, proposed infrastructure should be considered separately from currently operational transportation facilities, as timelines and implementation can change.
  </p>

  <h3 className="text-xl font-bold">
    Major Transit Points
  </h3>

  <ul className="list-disc space-y-2 pl-6">
    <li>Carmelaram Railway Station – approximately 8–10 km</li>
    <li>Proposed Dommasandra Metro Station – approximately 3–7 km, depending on the access point</li>
    <li>NH 44 / Hosur Road – approximately 8–12 km</li>
    <li>Outer Ring Road – approximately 13–15 km</li>
  </ul>

  <p>
    The existing road and railway network currently serve the locality, while future metro infrastructure may add further connectivity options.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Connectivity to Major IT and Business Hubs</h2>

  <p>Sarjapur's residential demand is closely linked to its proximity to multiple employment corridors. <strong>Wipro SEZ</strong> and <strong>RGA Tech Park</strong> are among the notable business destinations within the wider Sarjapur area. The Outer Ring Road further connects the locality with commercial campuses such as RMZ Ecoworld and Embassy TechVillage.</p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">IT / Business Hub</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Approx. Distance</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Wipro SEZ</td>
          <td className="border border-gray-300 px-4 py-3">7–10 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">RGA Tech Park</td>
          <td className="border border-gray-300 px-4 py-3">8–10 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">RMZ Ecoworld</td>
          <td className="border border-gray-300 px-4 py-3">12–15 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Embassy TechVillage</td>
          <td className="border border-gray-300 px-4 py-3">12–15 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Pritech Park</td>
          <td className="border border-gray-300 px-4 py-3">13–16 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Prestige Tech Park</td>
          <td className="border border-gray-300 px-4 py-3">14–17 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Electronic City</td>
          <td className="border border-gray-300 px-4 py-3">18–22 km</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Whitefield ITPL</td>
          <td className="border border-gray-300 px-4 py-3">18–22 km</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>This spread of employment centres allows professionals from different parts of Southeast and East Bangalore to consider Sarjapur based on their workplace and commuting needs.</p>

  <h3 className="text-xl font-bold">Education Infrastructure</h3>

  <p>The wider Sarjapur corridor has developed into an important educational zone, with schools offering CBSE, ICSE, IB, and international curricula. Several established institutions are located across the broader neighbourhood.</p>

  <p>Schools accessible from different parts of the Sarjapur belt include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><ExtLink href={`${WIKI}Indus_International_School,_Bangalore`}>Indus International School</ExtLink></li>
    <li><ExtLink href={`${WIKI}Oakridge_International_School`}>Oakridge International School</ExtLink></li>
    <li><ExtLink href={`${WIKI}The_International_School_Bangalore`}>The International School Bangalore</ExtLink></li>
    <li><ExtLink href={`${WIKI}Greenwood_High_International_School`}>Greenwood High International School</ExtLink></li>
    <li>Silver Oaks International School</li>
    <li><ExtLink href={`${WIKI}Inventure_Academy`}>Inventure Academy</ExtLink></li>
    <li><ExtLink href={`${WIKI}Global_Indian_International_School`}>Global Indian International School</ExtLink></li>
    <li>New Oxford High School</li>
  </ul>

  <p>The exact travel distance to each institution depends on the project's final location and the route used. The concentration of schools in the area can be relevant for families with school-going children. See our full list of the <IntLink href="/#TopSchools"><strong>top 10 schools near Sobha Aurelia</strong></IntLink>.</p>

  <h3 className="text-xl font-bold">Healthcare Facilities</h3>

  <p>Healthcare is another part of Sarjapur's expanding social infrastructure. Residents in the broader corridor can access hospitals and medical facilities around Sarjapur Road, Dommasandra, and the Outer Ring Road.</p>

  <p>Healthcare options in the surrounding area include Spandana Hospital, <ExtLink href={`${WIKI}Manipal_Hospitals`}>Manipal Hospitals</ExtLink>, Motherhood Hospital, <ExtLink href={`${WIKI}Apollo_Hospitals`}>Apollo</ExtLink> facilities, and Sakra World Hospital, depending on the exact location and route.</p>

  <p>In addition to larger hospitals, the surrounding residential neighbourhoods have local clinics, pharmacies, diagnostic centres, and other healthcare providers for routine medical requirements.</p>

  <h3 className="text-xl font-bold">Daily Convenience and Shopping</h3>

  <p>The Sarjapur corridor offers a growing selection of everyday retail and lifestyle services. Residents can find supermarkets, local stores, restaurants, cafés, banks, pharmacies, and other services along the major residential stretches.</p>

  <p>Retail and lifestyle destinations in the broader area include:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>D-Mart</li>
    <li>Decathlon Sarjapur Road</li>
    <li>Market Square Mall</li>
    <li>Nexus Whitefield</li>
    <li>Brookfield retail zone</li>
    <li><ExtLink href={`${WIKI}Phoenix_Marketcity_(Bangalore)`}>Phoenix Marketcity</ExtLink></li>
    <li>Restaurants and cafés along Sarjapur Road</li>
  </ul>

  <p>This combination of neighbourhood retail and larger shopping destinations provides residents with options for routine purchases as well as entertainment and lifestyle activities.</p>

  <h3 className="text-xl font-bold">Connectivity to Whitefield</h3>

  <p><ExtLink href={`${WIKI}Whitefield,_Bangalore`}><strong>Whitefield</strong></ExtLink> is one of Bangalore's major technology and residential destinations and is an important employment centre for residents of Sarjapur. Roads through Varthur and the Outer Ring Road provide connections toward Whitefield and <ExtLink href={`${WIKI}International_Tech_Park,_Bangalore`}>ITPL</ExtLink>.</p>

  <p>The distance from different parts of Sarjapur to Whitefield is approximately <strong>15–20 km</strong>, depending on the route. This connectivity is relevant for professionals working in Whitefield as well as families seeking access to the area's schools, hospitals, retail centres, and entertainment destinations.</p>

  <h3 className="text-xl font-bold">Connectivity to Electronic City</h3>

  <p><ExtLink href={`${WIKI}Electronic_City`}><strong>Electronic City</strong></ExtLink> forms another major employment corridor accessible from Sarjapur. The distance from the wider Sarjapur area is approximately <strong>18–22 km</strong>, although the actual travel distance and time depend on the project location, selected route, and traffic conditions.</p>

  <p>This connection is particularly relevant for professionals employed in the southern technology corridor, where numerous technology companies and business campuses are located.</p>

  <h3 className="text-xl font-bold">Airport Connectivity</h3>

  <p><ExtLink href={`${WIKI}Kempegowda_International_Airport`}><strong>Kempegowda International Airport</strong></ExtLink> is located in North Bangalore and is approximately <strong>45–50 km</strong> from the broader Sarjapur corridor by road.</p>

  <p>Airport travel therefore generally involves a longer cross-city journey compared with nearby employment and residential destinations. The actual travel time can vary considerably depending on traffic and the route selected. Major arterial roads and highway connections provide access toward the airport.</p>

  <h3 className="text-xl font-bold">Sarjapur as a Residential Hub</h3>

  <p>Sarjapur has developed into a significant residential market because of its combination of employment access and social infrastructure. The locality includes premium apartments, gated communities, villas, and plotted developments.</p>

  <p>One of the area's notable characteristics is its connection to multiple employment corridors rather than reliance on a single business district. Residents can access the Sarjapur IT corridor, Outer Ring Road, Whitefield, and Electronic City through the surrounding road network.</p>

  <p>The presence of schools, hospitals, shopping facilities, restaurants, and everyday services also contributes to the area's residential character.</p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Sobha Aurelia Location Advantages</h2>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Location Factor</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Potential Advantage</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Sarjapur Address</td>
          <td className="border border-gray-300 px-4 py-3">Established residential and technology corridor</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Road Network</td>
          <td className="border border-gray-300 px-4 py-3">Access to major Southeast Bangalore routes</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Railway</td>
          <td className="border border-gray-300 px-4 py-3">Carmelaram Railway Station within the wider corridor</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Metro</td>
          <td className="border border-gray-300 px-4 py-3">Proposed connectivity toward Sarjapur / Dommasandra</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">IT Parks</td>
          <td className="border border-gray-300 px-4 py-3">Wipro SEZ and RGA Tech Park within the wider Sarjapur belt</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">ORR Access</td>
          <td className="border border-gray-300 px-4 py-3">Connectivity toward Bellandur and major business parks</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Education</td>
          <td className="border border-gray-300 px-4 py-3">Multiple established schools and international institutions</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Healthcare</td>
          <td className="border border-gray-300 px-4 py-3">Hospitals and medical centres across Sarjapur and ORR</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Shopping</td>
          <td className="border border-gray-300 px-4 py-3">Supermarkets, malls, restaurants, and lifestyle destinations</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Whitefield</td>
          <td className="border border-gray-300 px-4 py-3">Road connectivity toward East Bangalore</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Electronic City</td>
          <td className="border border-gray-300 px-4 py-3">Access through southern Bangalore routes</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Airport</td>
          <td className="border border-gray-300 px-4 py-3">Connected through Bangalore's wider road network</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Why Sarjapur Works as a Location for Sobha Aurelia</h2>

  <p>The proposed <IntLink href="/location"><strong>Sobha Aurelia location</strong></IntLink> places the project, with its planned <IntLink href="/floor-plan"><strong>2, 3 and 4 BHK apartments</strong></IntLink> starting at <IntLink href="/price"><strong>₹1.2 Cr*</strong></IntLink>, within one of Bangalore's active residential corridors. Sarjapur combines residential communities with access to workplaces, educational institutions, healthcare facilities, retail outlets, and everyday services.</p>

  <p>Existing road connectivity is currently the primary transportation advantage, while railway access and proposed metro infrastructure provide additional connectivity considerations. Wipro SEZ, RGA Tech Park, the ORR business belt, Whitefield, and Electronic City are all part of the wider network surrounding Sarjapur.</p>

  <p>For prospective buyers, the location therefore needs to be evaluated not only in terms of the project itself but also in relation to the employment, education, healthcare, retail, and transportation infrastructure available around it.</p>
</div>
        </div>
      </div>
    </section>
  );
}
