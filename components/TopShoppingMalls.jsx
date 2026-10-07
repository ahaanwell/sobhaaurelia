/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";

const WIKI = "https://en.wikipedia.org/wiki/";

const malls = [
  { name: "Market Square Mall", distance: "~3–7 km", area: "Sarjapur Road" },
  { name: "Soul Space Spirit Centro", distance: "~7–10 km", area: <ExtLink href={`${WIKI}Bellandur`}>Bellandur</ExtLink> },
  { name: "Nexus Whitefield", distance: "~8–13 km", area: <ExtLink href={`${WIKI}Whitefield,_Bangalore`}>Whitefield</ExtLink> },
  { name: <ExtLink href={`${WIKI}Phoenix_Marketcity_(Bangalore)`}>Phoenix Marketcity</ExtLink>, key: "Phoenix Marketcity", distance: "~12–18 km", area: <ExtLink href={`${WIKI}Mahadevapura`}>Mahadevapura</ExtLink> },
  { name: "VR Bengaluru", distance: "~12–18 km", area: "Whitefield" },
  { name: "Nexus Shantiniketan", distance: "~13–18 km", area: "Whitefield" },
  { name: "Brookefield Mall", distance: "~10–15 km", area: "Brookefield" },
  { name: "Nexus Koramangala", distance: "~14–18 km", area: <ExtLink href={`${WIKI}Koramangala`}>Koramangala</ExtLink> },
  { name: "Central Mall, Bellandur", distance: "~6–10 km", area: "Bellandur" },
  { name: "Forum The Prestige City", distance: "Sarjapur Road", area: "Yamare / Sarjapur" },
];

export default function TopShoppingMalls() {
  return (
    <section
      id="TopShoppingMalls"
      aria-labelledby="TopShoppingMalls-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="TopShoppingMalls-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Top 10 Shopping Malls Near Sarjapur Road
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <img width={1000} height={664}
              className="w-full lg:w-1/2 m-auto mb-6"
              src="/images/shopping-mall.webp"
              alt="Shopping malls near Sobha Aurelia, Sarjapur Road Bangalore"
              loading="lazy"
            />
        <div className="space-y-6 text-gray-800">
  <p>
    <strong>Sarjapur Road</strong> has developed into a well-established residential and commercial corridor in <strong>Southeast <ExtLink href={`${WIKI}Bangalore`}>Bangalore</ExtLink></strong>, with access to shopping, dining and entertainment destinations both along the main road and in nearby <ExtLink href={`${WIKI}Whitefield,_Bangalore`}><strong>Whitefield</strong></ExtLink>, <ExtLink href={`${WIKI}Bellandur`}><strong>Bellandur</strong></ExtLink> and <ExtLink href={`${WIKI}Mahadevapura`}><strong>Mahadevapura</strong></ExtLink>. For residents of <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink>, this means everyday shopping and weekend outings are both within easy reach.
  </p>

  <p>
    From convenient neighbourhood shopping to large-format malls with fashion brands, restaurants, cinemas and entertainment facilities, residents around Sarjapur Road have several options for their everyday and weekend requirements. Read more about the wider <IntLink href="/location">Sobha Aurelia location and connectivity</IntLink>.
  </p>

  <p>
    The following are some of the prominent <strong>shopping malls near Sarjapur Road</strong>. Distances are <strong>approximate</strong> and may vary depending on the starting point, route and traffic conditions.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Shopping Mall</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Approx. Distance from Sarjapur Road</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Area</th>
        </tr>
      </thead>
      <tbody>
        {malls.map((mall) => (
          <tr key={mall.key || mall.name}>
            <td className="border border-gray-300 px-4 py-3 font-semibold">{mall.name}</td>
            <td className="border border-gray-300 px-4 py-3">{mall.distance}</td>
            <td className="border border-gray-300 px-4 py-3">{mall.area}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  <h3 className="text-xl font-bold">1. Market Square Mall</h3>

  <p>
    <strong>Market Square Mall</strong> is one of the convenient retail destinations on the <strong>Sarjapur Road</strong> corridor, around <strong>3–7 km</strong> away. Its location makes it suitable for everyday shopping, fashion, groceries, dining and routine family requirements.
  </p>

  <p>
    For residents living along Sarjapur Road, the mall can provide a relatively convenient alternative to travelling toward Whitefield or central Bangalore for regular shopping.
  </p>

  <h3 className="text-xl font-bold">2. Soul Space Spirit Centro</h3>

  <p>
    <strong>Soul Space Spirit Centro</strong> is located on the <ExtLink href={`${WIKI}Outer_Ring_Road,_Bangalore`}>Outer Ring Road</ExtLink> in <ExtLink href={`${WIKI}Bellandur`}><strong>Bellandur</strong></ExtLink>, about <strong>7–10 km</strong> away, and serves the wider Sarjapur Road and Southeast Bangalore residential catchment.
  </p>

  <p>
    The mall combines retail, dining and entertainment options and can be considered for shopping trips, meals and family outings. Its location toward Bellandur also makes it relevant for residents travelling toward the Outer Ring Road employment corridor.
  </p>

  <h3 className="text-xl font-bold">3. Nexus Whitefield</h3>

  <p>
    <strong>Nexus Whitefield</strong> is a major shopping destination on Whitefield Main Road in <ExtLink href={`${WIKI}Whitefield,_Bangalore`}><strong>Whitefield</strong></ExtLink>, roughly <strong>8–13 km</strong> away. The mall offers a broader selection of fashion, lifestyle, food and entertainment options than smaller neighbourhood retail centres.
  </p>

  <p>
    It is accessible from Sarjapur Road through the connecting Whitefield and <ExtLink href={`${WIKI}Varthur`}>Varthur</ExtLink> corridors.
  </p>

  <h3 className="text-xl font-bold">4. Phoenix Marketcity</h3>

  <p>
    <ExtLink href={`${WIKI}Phoenix_Marketcity_(Bangalore)`}><strong>Phoenix Marketcity</strong></ExtLink> in <ExtLink href={`${WIKI}Mahadevapura`}><strong>Mahadevapura</strong></ExtLink> is one of the larger shopping and entertainment destinations accessible from Southeast Bangalore, at around <strong>12–18 km</strong>.
  </p>

  <p>
    The mall is suited to full-day outings, with a broad retail mix complemented by restaurants, entertainment and cinema facilities. Residents of Sarjapur Road can reach the mall through the Outer Ring Road and connecting East Bangalore routes.
  </p>

  <h3 className="text-xl font-bold">5. VR Bengaluru</h3>

  <p>
    <strong>VR Bengaluru</strong> is a prominent retail and lifestyle destination in the <strong>Whitefield</strong> area, about <strong>12–18 km</strong> away. It combines shopping with restaurants, entertainment and leisure-oriented facilities.
  </p>

  <p>
    For Sarjapur Road residents, the Whitefield location provides another option for weekend shopping and dining, particularly for those travelling toward the eastern IT corridor.
  </p>

  <h3 className="text-xl font-bold">6. Nexus Shantiniketan</h3>

  <p>
    <strong>Nexus Shantiniketan</strong> is located in <strong>Whitefield</strong>, around <strong>13–18 km</strong> away, and forms part of the larger retail and commercial ecosystem of East Bangalore.
  </p>

  <p>
    The mall provides a combination of fashion, lifestyle, dining and entertainment options. Its location can make it a useful shopping destination for residents who regularly travel between Sarjapur Road and Whitefield.
  </p>

  <h3 className="text-xl font-bold">7. Brookefield Mall</h3>

  <p>
    <strong>Brookefield Mall</strong> is situated on ITPL Main Road in <strong>Brookefield</strong>, about <strong>10–15 km</strong> away. The retail destination serves residents of Brookefield, Whitefield and surrounding neighbourhoods.
  </p>

  <p>
    Its location makes it another accessible choice from Sarjapur Road for shopping, dining and entertainment, particularly for residents travelling toward the <ExtLink href={`${WIKI}International_Tech_Park,_Bangalore`}>ITPL</ExtLink> side of East Bangalore.
  </p>

  <h3 className="text-xl font-bold">8. Nexus Koramangala</h3>

  <p>
    <strong>Nexus Koramangala</strong> is located on <ExtLink href={`${WIKI}Hosur_Road`}>Hosur Road</ExtLink> in <ExtLink href={`${WIKI}Koramangala`}><strong>Koramangala</strong></ExtLink> and is a longer-distance shopping option from Sarjapur Road, at around <strong>14–18 km</strong>.
  </p>

  <p>
    The mall is known for its extensive retail and entertainment offering and can be considered for shoppers looking for a wider selection of brands, restaurants and leisure activities.
  </p>

  <h3 className="text-xl font-bold">9. Central Mall, Bellandur</h3>

  <p>
    <strong>Central Mall</strong> in <strong>Bellandur</strong> is another retail destination accessible from the Sarjapur Road corridor, about <strong>6–10 km</strong> away. Its Bellandur location places it close to several residential communities and technology hubs along the Outer Ring Road.
  </p>

  <p>
    The destination can be considered for fashion, lifestyle shopping, dining and other routine retail requirements.
  </p>

  <h3 className="text-xl font-bold">10. Forum The Prestige City</h3>

  <p>
    <strong>Forum The Prestige City</strong> is located along the <strong>Sarjapur–<ExtLink href={`${WIKI}Marathahalli`}>Marathahalli</ExtLink> Road</strong> at Yamare. Its location within the <ExtLink href={`${WIKI}Sarjapur`}>Sarjapur</ExtLink> growth corridor makes it particularly relevant to residents in the southern and eastern parts of the area.
  </p>

  <p>
    As a township-linked retail destination, it adds to the evolving shopping and lifestyle infrastructure around Sarjapur Road.
  </p>

  <h3 className="text-xl font-bold">Shopping and Lifestyle Connectivity Around Sarjapur Road</h3>

  <p>
    The retail ecosystem surrounding Sarjapur Road extends beyond the immediate main road. Residents can access neighbourhood shopping facilities for everyday requirements while larger destinations in Bellandur, Whitefield, Brookefield and Mahadevapura provide more extensive retail and entertainment choices.
  </p>

  <p>
    The corridor therefore offers a combination of <strong>convenient local shopping and larger destination malls</strong>, allowing residents of <strong>Sobha Aurelia</strong> to choose between quick everyday purchases and longer weekend outings. Inside the project itself, residents can also look forward to the planned <IntLink href="/amenities">Sobha Aurelia amenities</IntLink>.
  </p>
</div>
      </div>
    </section>
  );
}
