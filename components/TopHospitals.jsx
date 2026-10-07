/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";

const WIKI = "https://en.wikipedia.org/wiki/";

const hospitals = [
  { name: "Motherhood Hospital", distance: "~6–10 km", area: "Sarjapur Road" },
  { name: "Manipal Hospital", wiki: "Manipal_Hospitals", distance: "~10–14 km", area: "Sarjapur Road / Bellandur" },
  { name: "Apollo Hospitals", wiki: "Apollo_Hospitals", distance: "~9–13 km", area: "Sarjapur Road" },
  { name: "SPARSH Hospital", distance: "~10–14 km", area: "Sarjapur Road" },
  { name: "Cloudnine Hospital", wiki: "Cloudnine", distance: "~11–15 km", area: "Sarjapur Road" },
  { name: "Kshema Hospital", distance: "~7–11 km", area: "Kodathi / Sarjapur–Marathahalli Road" },
  { name: "Snehadaan Hospital", distance: "~8–12 km", area: "Mullur / Sarjapur Road" },
  { name: "Sakra World Hospital", distance: "~14–18 km", area: "Bellandur / ORR" },
  { name: "Bangalore Gastro Centre Hospitals", distance: "~4–8 km", area: "Sarjapura" },
  { name: "Narayana Health City", wiki: "Narayana_Health", distance: "~18–24 km", area: "Bommasandra" },
];

export default function TopHospitals() {
  return (
    <section
      id="TopHospitals"
      aria-labelledby="TopHospitals-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="TopHospitals-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Top 10 Hospitals Near Sobha Aurelia
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <img width={1000} height={664}
              className="w-full lg:w-1/2 m-auto mb-6"
              src="/images/sparsh-hospital.webp"
              alt="Hospitals near Sobha Aurelia, Sarjapur Road Bangalore"
              loading="lazy"
            />
        <div className="space-y-6 text-gray-800">
  <p>
    Healthcare accessibility is an important consideration for homebuyers, particularly for families looking at long-term residential communities. <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink> is proposed in <ExtLink href={`${WIKI}Sarjapur`}><strong>Sarjapur</strong></ExtLink>, an area with access to hospitals and medical facilities across <strong>Sarjapur Road</strong>, <ExtLink href={`${WIKI}Bellandur`}><strong>Bellandur</strong></ExtLink> and the surrounding <strong>Southeast <ExtLink href={`${WIKI}Bangalore`}>Bangalore</ExtLink></strong> corridor.
  </p>

  <p>
    The following <strong>hospitals near Sobha Aurelia</strong> represent some of the notable healthcare facilities that prospective residents can consider around the broader <IntLink href="/location">Sobha Aurelia location</IntLink>. Distances are <strong>approximate road distances</strong> and may vary depending on the exact project entry point, route and traffic conditions.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Hospital</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Approx. Distance from Sobha Aurelia</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Location / Area</th>
        </tr>
      </thead>
      <tbody>
        {hospitals.map((hospital) => (
          <tr key={hospital.name}>
            <td className="border border-gray-300 px-4 py-3 font-semibold">
              {hospital.wiki ? <ExtLink href={`${WIKI}${hospital.wiki}`}>{hospital.name}</ExtLink> : hospital.name}
            </td>
            <td className="border border-gray-300 px-4 py-3">{hospital.distance}</td>
            <td className="border border-gray-300 px-4 py-3">{hospital.area}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  <h3 className="text-xl font-bold">1. Motherhood Hospital, Sarjapur Road</h3>

  <p>
    <strong>Motherhood Hospital</strong> is a prominent healthcare facility along <strong>Sarjapur Main Road</strong>. It is particularly known for maternity, women's healthcare and related medical services, making it relevant for families seeking specialised healthcare facilities in the Sarjapur corridor. The hospital is approximately <strong>6–10 km</strong> from the proposed Sobha Aurelia location, depending on the route taken.
  </p>

  <h3 className="text-xl font-bold">2. Manipal Hospital, Sarjapur Road</h3>

  <p>
    <ExtLink href={`${WIKI}Manipal_Hospitals`}><strong>Manipal Hospitals</strong></ExtLink> Sarjapur Road is a major multispeciality hospital serving residents of <strong>Sarjapur Road</strong>, <strong>Bellandur</strong> and surrounding parts of Southeast Bangalore. The facility provides access to a broad range of medical specialities and is approximately <strong>10–14 km</strong> from Sobha Aurelia by road.
  </p>

  <h3 className="text-xl font-bold">3. Apollo Hospitals, Sarjapur Road</h3>

  <p>
    <ExtLink href={`${WIKI}Apollo_Hospitals`}><strong>Apollo Hospitals</strong></ExtLink> Sarjapur Road is located along <strong>Sarjapur Road</strong> near Decathlon and provides multispeciality healthcare services. Its location makes it accessible to residential communities along the Sarjapur corridor. The approximate road distance from Sobha Aurelia is <strong>9–13 km</strong>.
  </p>

  <h3 className="text-xl font-bold">4. SPARSH Hospital, Sarjapur Road</h3>

  <p>
    <strong>SPARSH Hospital</strong> Sarjapur Road is located on Sarjapur Main Road in the <ExtLink href={`${WIKI}Carmelaram`}><strong>Carmelaram</strong></ExtLink> area. The hospital provides specialised medical and surgical care and adds another established healthcare option for residents in the broader Sarjapur and Southeast Bangalore region. It is approximately <strong>10–14 km</strong> from Sobha Aurelia.
  </p>

  <h3 className="text-xl font-bold">5. Cloudnine Hospital, Sarjapur Road</h3>

  <p>
    <ExtLink href={`${WIKI}Cloudnine`}><strong>Cloudnine Hospital</strong></ExtLink> Sarjapur Road is situated in the Kaikondrahalli area along <strong>Sarjapur Road</strong>. The facility focuses strongly on maternity, gynaecology, fertility, paediatric and neonatal care. The hospital is approximately <strong>11–15 km</strong> from the proposed Sobha Aurelia development.
  </p>

  <h3 className="text-xl font-bold">6. Kshema Hospital</h3>

  <p>
    <strong>Kshema Hospital</strong> is located near <ExtLink href={`${WIKI}Kodathi`}><strong>Kodathi</strong></ExtLink> Gate along the <strong>Sarjapur–<ExtLink href={`${WIKI}Marathahalli`}>Marathahalli</ExtLink> Road</strong> corridor. It provides another healthcare option for residents living in the Sarjapur and surrounding residential areas. The approximate distance from Sobha Aurelia is <strong>7–11 km</strong>.
  </p>

  <h3 className="text-xl font-bold">7. Snehadaan Hospital</h3>

  <p>
    <strong>Snehadaan Hospital</strong> is located in <strong>Mullur</strong> along the Sarjapur Road corridor. The hospital provides healthcare services for residents in the surrounding communities and is approximately <strong>8–12 km</strong> from Sobha Aurelia, depending on the route.
  </p>

  <h3 className="text-xl font-bold">8. Sakra World Hospital</h3>

  <p>
    <strong>Sakra World Hospital</strong> is a major hospital located toward the <strong>Bellandur</strong> and <ExtLink href={`${WIKI}Outer_Ring_Road,_Bangalore`}>Outer Ring Road</ExtLink> side of Southeast Bangalore. It provides access to tertiary healthcare services and is approximately <strong>14–18 km</strong> from Sobha Aurelia. It is also listed among the healthcare facilities serving the wider Sarjapur Road area.
  </p>

  <h3 className="text-xl font-bold">9. Bangalore Gastro Centre Hospitals</h3>

  <p>
    <strong>Bangalore Gastro Centre Hospitals</strong> is located along the Sarjapur–Marathahalli Road corridor in the <strong>Sarjapura</strong> area. It has a specialised focus on gastroenterology and related healthcare services. The facility is approximately <strong>4–8 km</strong> from Sobha Aurelia, making it one of the closest options on this list.
  </p>

  <h3 className="text-xl font-bold">10. Narayana Health City</h3>

  <p>
    <ExtLink href={`${WIKI}Narayana_Health`}><strong>Narayana Health City</strong></ExtLink> in <ExtLink href={`${WIKI}Bommasandra`}><strong>Bommasandra</strong></ExtLink> is a larger healthcare destination accessible from the broader Southeast Bangalore region. It provides access to specialised and tertiary medical services and can be considered for more advanced healthcare requirements. The approximate road distance from Sobha Aurelia is <strong>18–24 km</strong>, depending on the route.
  </p>

  <h3 className="text-xl font-bold">Healthcare Connectivity Around Sobha Aurelia</h3>

  <p>
    The proposed <strong>Sobha Aurelia</strong> location benefits from being within the wider <strong>Sarjapur healthcare corridor</strong>, where residents can access maternity hospitals, multispeciality facilities, specialised medical centres and larger tertiary-care hospitals.
  </p>

  <p>
    For routine medical requirements, several facilities are available along Sarjapur Road and in nearby neighbourhoods. Larger hospitals toward Bellandur, the Outer Ring Road and Bommasandra provide additional options for specialised and tertiary healthcare. See the <IntLink href="/master-plan">Sobha Aurelia master plan</IntLink> for how the <strong>~25-acre</strong> community itself is laid out.
  </p>
</div>
      </div>
    </section>
  );
}
