/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";

const WIKI = "https://en.wikipedia.org/wiki/";

const schools = [
  { name: "Indus International School Bangalore", wiki: "Indus_International_School,_Bangalore", distance: "~8 km", area: "Sarjapura–Attibele Road" },
  { name: "Oakridge International School Bangalore", wiki: "Oakridge_International_School", distance: "~10 km", area: "Varthur / Dommasandra" },
  { name: "The International School Bangalore (TISB)", wiki: "The_International_School_Bangalore", distance: "~10 km", area: "Dommasandra" },
  { name: "Silver Oaks International School", distance: "~10 km", area: "Sarjapur" },
  { name: "Greenwood High International School", wiki: "Greenwood_High_International_School", distance: "~11 km", area: "Varthur–Sarjapur" },
  { name: "Global Indian International School", wiki: "Global_Indian_International_School", distance: "~11 km", area: "Heggondahalli" },
  { name: "Inventure Academy", wiki: "Inventure_Academy", distance: "~12 km", area: "Whitefield–Sarjapur Road" },
  { name: "Delhi Public School", wiki: "Delhi_Public_School_Society", distance: "~13 km", area: "Sarjapur Road" },
  { name: "St. Patrick's Academy", distance: "~14 km", area: "Sarjapur Road" },
  { name: "Harvest International School", distance: "~15 km", area: "Kodathi / Carmelaram" },
];

export default function TopSchools() {
  return (
    <section
      id="TopSchools"
      aria-labelledby="TopSchools-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="TopSchools-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Top 10 Schools Near Sobha Aurelia
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <img width={1000} height={664}
              className="w-full lg:w-1/2 m-auto mb-6"
              src="/images/school.webp"
              alt="Top schools near Sobha Aurelia, Sarjapur Bangalore"
              loading="lazy"
            />
        <div className="space-y-6 text-gray-800">
  <p>
    Education is an important consideration for families evaluating a residential property, particularly for those planning to stay in the community for many years. <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink> is proposed in <ExtLink href={`${WIKI}Sarjapur`}><strong>Sarjapur</strong></ExtLink>, an established residential corridor with access to several schools across Sarjapur, <ExtLink href={`${WIKI}Dommasandra`}>Dommasandra</ExtLink>, <ExtLink href={`${WIKI}Gunjur`}>Gunjur</ExtLink> and the wider <strong>Southeast <ExtLink href={`${WIKI}Bangalore`}>Bangalore</ExtLink></strong> region.
  </p>

  <p>
    The <strong>schools near Sobha Aurelia</strong> listed below include well-known institutions that are accessible from the broader <IntLink href="/location">Sobha Aurelia location</IntLink>. Distances are <strong>approximate road distances</strong> and may vary depending on the exact project entrance, route selected and traffic conditions.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">School</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Approx. Distance from Sobha Aurelia</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Area</th>
        </tr>
      </thead>
      <tbody>
        {schools.map((school) => (
          <tr key={school.name}>
            <td className="border border-gray-300 px-4 py-3 font-semibold">
              {school.wiki ? <ExtLink href={`${WIKI}${school.wiki}`}>{school.name}</ExtLink> : school.name}
            </td>
            <td className="border border-gray-300 px-4 py-3">{school.distance}</td>
            <td className="border border-gray-300 px-4 py-3">{school.area}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  <p>
    The approximate proximity figures above are consistent with available Sarjapur-area project and locality sources, although they should not be treated as live navigation distances.
  </p>

  <h3 className="text-xl font-bold">1. Indus International School Bangalore</h3>

  <p>
    <ExtLink href={`${WIKI}Indus_International_School,_Bangalore`}><strong>Indus International School Bangalore</strong></ExtLink> is located in the <strong>Sarjapura–<ExtLink href={`${WIKI}Attibele`}>Attibele</ExtLink> Road</strong> area and is one of the established international schools serving the wider Sarjapur region. Its location makes it a relevant educational option for families considering residential communities in this part of Bangalore.
  </p>

  <p>
    The school is approximately <strong>8 km from Sobha Aurelia</strong>, subject to the final project access point and selected road route.
  </p>

  <h3 className="text-xl font-bold">2. Oakridge International School Bangalore</h3>

  <p>
    <ExtLink href={`${WIKI}Oakridge_International_School`}><strong>Oakridge International School Bangalore</strong></ExtLink> is situated near <strong>Dommasandra</strong> along the <ExtLink href={`${WIKI}Varthur`}>Varthur</ExtLink> Road corridor. It is an international school located within the broader educational cluster surrounding Sarjapur and Southeast Bangalore.
  </p>

  <p>
    The approximate distance from Sobha Aurelia is <strong>around 10 km</strong>.
  </p>

  <h3 className="text-xl font-bold">3. The International School Bangalore (TISB)</h3>

  <p>
    <ExtLink href={`${WIKI}The_International_School_Bangalore`}><strong>The International School Bangalore (TISB)</strong></ExtLink> is located near <strong>Dommasandra</strong> on the <strong>Sarjapur–<ExtLink href={`${WIKI}Marathahalli`}>Marathahalli</ExtLink> Road</strong> corridor. Its proximity to Sarjapur makes it one of the notable educational institutions accessible from the area.
  </p>

  <p>
    TISB is approximately <strong>10 km from Sobha Aurelia</strong>, depending on the route and traffic conditions.
  </p>

  <h3 className="text-xl font-bold">4. Silver Oaks International School</h3>

  <p>
    <strong>Silver Oaks International School</strong> is another established school serving families in the <strong>Sarjapur</strong> area. It is included among the educational institutions commonly referenced in the wider Sarjapur residential corridor.
  </p>

  <p>
    The school is approximately <strong>10 km from the proposed Sobha Aurelia location</strong>. The actual driving distance may vary based on the route used.
  </p>

  <h3 className="text-xl font-bold">5. Greenwood High International School</h3>

  <p>
    <ExtLink href={`${WIKI}Greenwood_High_International_School`}><strong>Greenwood High International School</strong></ExtLink> is located in the wider <strong>Varthur–Sarjapur</strong> area and is another prominent educational option for families living around this corridor. Available locality information places Greenwood High at approximately <strong>11 km</strong> from the project area.
  </p>

  <p>
    The school serves students across multiple grade levels and is part of the established educational ecosystem around Southeast Bangalore.
  </p>

  <h3 className="text-xl font-bold">6. Global Indian International School</h3>

  <p>
    <ExtLink href={`${WIKI}Global_Indian_International_School`}><strong>Global Indian International School</strong></ExtLink> is located on the <strong>Whitefield–Sarjapur Main Road</strong> near Heggondahalli. Its position along this corridor makes it accessible to residents of several Sarjapur and surrounding communities.
  </p>

  <p>
    The approximate distance from Sobha Aurelia is <strong>around 11 km</strong>.
  </p>

  <h3 className="text-xl font-bold">7. Inventure Academy</h3>

  <p>
    <ExtLink href={`${WIKI}Inventure_Academy`}><strong>Inventure Academy</strong></ExtLink> is located along the <strong>Whitefield–Sarjapur Road</strong> near the Dommasandra side of the corridor. It is an established international school serving students from the early years through senior grades.
  </p>

  <p>
    The school is approximately <strong>12 km from Sobha Aurelia</strong>, depending on the route taken.
  </p>

  <h3 className="text-xl font-bold">8. Delhi Public School</h3>

  <p>
    <ExtLink href={`${WIKI}Delhi_Public_School_Society`}><strong>Delhi Public School</strong></ExtLink> is another recognised school option within the wider Sarjapur educational network. Locality proximity information places the institution at approximately <strong>13 km</strong> from the proposed Sobha Aurelia development.
  </p>

  <p>
    Its location provides families with another schooling option within the broader Southeast Bangalore residential corridor.
  </p>

  <h3 className="text-xl font-bold">9. St. Patrick's Academy</h3>

  <p>
    <strong>St. Patrick's Academy</strong> is located within the wider <strong>Sarjapur</strong> educational catchment and is included among the schools accessible from the area.
  </p>

  <p>
    The approximate road distance from Sobha Aurelia is <strong>around 14 km</strong>. Families should confirm the current school location, admission availability and travel route directly with the institution.
  </p>

  <h3 className="text-xl font-bold">10. Harvest International School</h3>

  <p>
    <strong>Harvest International School</strong> is located near <ExtLink href={`${WIKI}Kodathi`}><strong>Kodathi</strong></ExtLink> and <ExtLink href={`${WIKI}Carmelaram`}><strong>Carmelaram</strong></ExtLink>, along the Sarjapur Road corridor. Its location makes it accessible to residential communities across Sarjapur and surrounding Southeast Bangalore neighbourhoods.
  </p>

  <p>
    The school is approximately <strong>15 km from Sobha Aurelia</strong>, although the actual travel distance can change according to the selected route.
  </p>

  <h3 className="text-xl font-bold">Educational Connectivity Around Sobha Aurelia</h3>

  <p>
    The Sarjapur region has developed into an important residential and educational corridor, with several schools located across Sarjapur, Dommasandra, Gunjur, Kodathi and the <strong>Whitefield–Sarjapur Road</strong> belt.
  </p>

  <p>
    For families considering <strong>Sobha Aurelia</strong>, with its planned <IntLink href="/floor-plan"><strong>2, 3 and 4 BHK apartments</strong></IntLink>, this provides access to a range of educational choices without limiting the search to a single neighbourhood. Schools differ in curriculum, admission requirements, grade availability and educational approach, so parents should evaluate each institution according to their individual requirements.
  </p>
</div>
      </div>
    </section>
  );
}
