/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";
import { ProjectsComparison, TopProjectsList } from "@/components/TopSobhaProjects";

const zones = [
  {
    zone: "East",
    areas: "Whitefield, Marathahalli, Hoskote",
    draw: "Large IT parks and the Outer Ring Road office belt",
    sobha: "Sobha One World, Sobha Liora, Sobha Neopolis",
  },
  {
    zone: "South-East",
    areas: "Sarjapur, Sarjapur Road",
    draw: "Quick access to the Outer Ring Road and newer gated communities",
    sobha: <IntLink href="/">Sobha Aurelia</IntLink>,
  },
  {
    zone: "North",
    areas: "Hennur, Hebbal",
    draw: "Route to the international airport and growing office space",
    sobha: "Sobha Hennur",
  },
  {
    zone: "South",
    areas: "Electronic City, Hosur Road",
    draw: "Established tech hub with relatively lower entry prices",
    sobha: "Sobha Madison Heights",
  },
];

function BangalorePage({ faqs = [] }) {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Bangalore"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Buying a Home in Bangalore – Sobha Aurelia & 5 Leading Sobha Projects
          </h1>
          <DownloadActions/>
          <div className="space-y-6 text-gray-800 mt-6">
            <p>
              <ExtLink href="https://en.wikipedia.org/wiki/Bangalore"><strong>Bengaluru</strong></ExtLink>, the capital of Karnataka, draws homebuyers from across India for its jobs, its pleasant weather and its wide range of neighbourhoods. This guide explains what the city offers, how its main residential zones differ, and where <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink> in Sarjapur sits alongside five other well-known projects by <ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink>.
            </p>

            <h2 className="text-2xl font-bold">What Makes Bengaluru Attractive to Homebuyers</h2>

            <ul className="list-disc space-y-3 pl-6">
              <li>
                <strong>Jobs:</strong> Often called India's Silicon Valley, the city hosts a large share of the country's technology companies, start-ups and global capability centres. Office clusters along the Outer Ring Road, in Whitefield, in Electronic City and in the north keep housing demand steady.
              </li>
              <li>
                <strong>Climate:</strong> Sitting on the Deccan Plateau at roughly 900 metres above sea level, Bengaluru stays milder than most large Indian cities for much of the year.
              </li>
              <li>
                <strong>Education and healthcare:</strong> Families can choose from a wide range of schools, colleges and research institutes, along with large multi-speciality hospitals across the city.
              </li>
              <li>
                <strong>Transport:</strong> The <ExtLink href="https://en.wikipedia.org/wiki/Namma_Metro">Namma Metro</ExtLink> network is still expanding, and Kempegowda International Airport in the north handles domestic and international flights.
              </li>
            </ul>

            <h2 className="text-2xl font-bold">Bangalore's Main Residential Zones at a Glance</h2>

            <p>
              Each part of the city suits a different kind of buyer. The table below matches the major zones with the Sobha projects covered on this page.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full min-w-160 border-collapse text-left text-sm md:text-base">
                <thead>
                  <tr>
                    <th className="border border-gray-300 px-4 py-3 font-semibold">Zone</th>
                    <th className="border border-gray-300 px-4 py-3 font-semibold">Key Areas</th>
                    <th className="border border-gray-300 px-4 py-3 font-semibold">Why Buyers Look Here</th>
                    <th className="border border-gray-300 px-4 py-3 font-semibold">Sobha Projects</th>
                  </tr>
                </thead>
                <tbody>
                  {zones.map((row) => (
                    <tr key={row.zone}>
                      <td className="border border-gray-300 px-4 py-3 font-semibold">{row.zone}</td>
                      <td className="border border-gray-300 px-4 py-3">{row.areas}</td>
                      <td className="border border-gray-300 px-4 py-3">{row.draw}</td>
                      <td className="border border-gray-300 px-4 py-3">{row.sobha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold">Where Sobha Aurelia Fits In</h2>

            <p>
              <strong>Sobha Aurelia</strong> is planned on about <IntLink href="/master-plan">25 acres</IntLink> in <IntLink href="/location">Sarjapur</IntLink>, with close to 1,400 homes across <IntLink href="/floor-plan">2, 3 and 4 BHK layouts</IntLink>. At <IntLink href="/price">₹1.2 Cr* for a 2 BHK</IntLink>, it sits in the mid-to-upper part of the Sobha price range in Bangalore. Its proposed handover of December 2032 is later than any of the projects below, which suits buyers who are planning ahead rather than looking to move in soon.
            </p>

            <h2 className="text-2xl font-bold">Top 5 Sobha Projects in Bangalore</h2>

            <p>
              These five projects show the variety in Sobha's Bangalore portfolio, from a 7-acre low-density community to a 350-acre township, with starting prices from ₹70 Lakhs to ₹2.40 Cr.
            </p>
          </div>

          <TopProjectsList />

          <div className="space-y-6 text-gray-800 mt-10">
            <h2 className="text-2xl font-bold">Sobha Aurelia vs Other Sobha Projects – Side by Side</h2>
          </div>

          <ProjectsComparison />

          <div className="space-y-6 text-gray-800 mt-10">
            <h2 className="text-2xl font-bold">How to Pick the Right Sobha Project for You</h2>

            <p>Once you have a shortlist, these four questions usually settle the choice:</p>

            <ol className="list-decimal space-y-3 pl-6">
              <li>
                <strong>When do you need to move in?</strong> Stated handovers range from December 2027 (Sobha Neopolis) to December 2032 (Sobha Aurelia). An earlier date suits buyers who need a home soon, while a later one gives more time to arrange funds.
              </li>
              <li>
                <strong>What is your budget?</strong> Entry prices run from ₹70 Lakhs at Sobha Madison Heights to ₹2.40 Cr at Sobha Hennur. Remember to add GST, stamp duty, registration and other charges to the base price.
              </li>
              <li>
                <strong>Do you prefer a large or small community?</strong> Sobha Liora plans around 420 homes, while Sobha Hennur plans more than 4,400. Bigger projects usually offer more facilities; smaller ones tend to feel quieter.
              </li>
              <li>
                <strong>Where will you travel to every day?</strong> Test the drive from each site to your office and your children's school at peak hours before deciding.
              </li>
            </ol>

            {faqs.length > 0 && (
              <>
                <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
                {faqs.map(([question, answer]) => (
                  <div key={question}>
                    <h3 className="text-xl font-bold">{question}</h3>
                    <p className="mt-2">{answer}</p>
                  </div>
                ))}
              </>
            )}

            <p>
              Need the latest price sheet, brochure or a site visit for Sobha Aurelia? Get in touch through our <IntLink href="/contact">contact page</IntLink>.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default BangalorePage;
