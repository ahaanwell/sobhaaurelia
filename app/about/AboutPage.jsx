/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

const keyNumbers = [
  { value: "~25 Acres", label: "Site size", href: "/master-plan" },
  { value: "~1,400", label: "Homes planned" },
  { value: "2, 3 & 4 BHK", label: "Apartment types", href: "/floor-plan" },
  { value: "₹1.2 Cr*", label: "2 BHK entry price", href: "/price" },
  { value: "Dec 2032", label: "Proposed handover" },
];

function AboutPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"About"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Sobha Aurelia, Sarjapur – Project Overview & Who We Are
          </h1>
          <DownloadActions/>
          <div className="mt-6 space-y-8">
            <p className="text-gray-800">
              Buying a home that is still years from completion means relying on accurate, up-to-date information. Below, we answer the <IntLink href="/faq">questions buyers ask us most</IntLink> about <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink>, its developer, and this website.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full min-w-140 border-collapse text-center text-gray-800">
                <tbody>
                  <tr>
                    {keyNumbers.map((item) => (
                      <td key={item.label} className="border border-gray-300 px-3 pt-4 pb-1 text-xl font-bold text-gray-900">
                        {item.href ? <IntLink href={item.href}>{item.value}</IntLink> : item.value}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    {keyNumbers.map((item) => (
                      <td key={item.label} className="border border-gray-300 px-3 pb-4 pt-1 text-sm text-gray-600">
                        {item.label}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                What is Sobha Aurelia?
              </h2>
              <p className="mt-4 text-gray-800">
                An upcoming residential community from <ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink>, planned on roughly <strong>25 acres</strong> in <ExtLink href="https://en.wikipedia.org/wiki/Sarjapur"><strong>Sarjapur</strong></ExtLink>. Close to <strong>1,400 apartments</strong> are proposed across <IntLink href="/floor-plan">2, 3 and 4 BHK layouts</IntLink>. A 2 BHK is expected to start at <IntLink href="/price"><strong>₹1.2 Cr*</strong></IntLink>, and 3 and 4 BHK pricing is shared on request. The project is at an early stage, so the unit count, the <strong>December 2032</strong> handover date and some specifications may still be revised.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Why is Sarjapur a good place to live?
              </h2>
              <p className="mt-4 text-gray-800">
                Sarjapur, in south-east <ExtLink href="https://en.wikipedia.org/wiki/Bangalore">Bangalore</ExtLink>, has become one of the city's busiest residential markets. Sarjapur Road links the area to the Outer Ring Road, which suits people working in the eastern and south-eastern office hubs, and schools, hospitals and shops have grown alongside new housing. Distances, landmarks and a map are on the <IntLink href="/location">location page</IntLink>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Who is the developer?
              </h2>
              <p className="mt-4 text-gray-800">
                <ExtLink href="https://en.wikipedia.org/wiki/Sobha_(company)"><strong>Sobha Limited</strong></ExtLink>, a Bangalore-based builder that does most of its work in-house, from design and engineering to construction and interior fit-outs. This gives the company closer control over quality and schedules. Bangalore is its biggest market, and you can see how Sobha Aurelia stacks up against the developer's other launches in our guide to <IntLink href="/bangalore">Sobha projects in Bangalore</IntLink>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Is this the official Sobha website?
              </h2>
              <p className="mt-4 text-gray-800">
                <strong>No.</strong> This site is run by a <strong>RERA-authorised real estate agent</strong> and does not speak on behalf of Sobha Limited. We gather publicly available details, such as the <IntLink href="/master-plan">master plan</IntLink>, <IntLink href="/amenities">amenities</IntLink>, floor plans and prices, so you can compare everything in one place before contacting the builder.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                How can our team help you?
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-gray-800">
                  <thead>
                    <tr>
                      <th className="border border-gray-300 px-4 py-3 font-semibold">If you need…</th>
                      <th className="border border-gray-300 px-4 py-3 font-semibold">We can…</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Pricing</td>
                      <td className="border border-gray-300 px-4 py-3">Send the current <IntLink href="/price">price sheet</IntLink> with a breakdown of charges.</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Layouts</td>
                      <td className="border border-gray-300 px-4 py-3">Share the brochure and the latest <IntLink href="/floor-plan">unit plans</IntLink>.</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">A visit</td>
                      <td className="border border-gray-300 px-4 py-3">Arrange a guided site visit in Sarjapur at a time that suits you.</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Buying help</td>
                      <td className="border border-gray-300 px-4 py-3">Explain booking steps, payment schedules and home loan options.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                What should you check before booking?
              </h2>
              <p className="mt-4 text-gray-800">
                Everything on this website is indicative. Before paying a booking amount, look up the project's registration on the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink>, get the final price, carpet area and specifications in writing from the developer, and read the agreement and payment terms carefully, ideally with legal advice. Questions? Reach us through the <IntLink href="/contact">contact page</IntLink>.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default AboutPage;
