/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";

const WIKI = "https://en.wikipedia.org/wiki/";

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-white py-14 px-4 border-t border-gray-100"
    >
      <div className="max-w-4xl mx-auto mt-6">
        <h2
          id="faq-heading"
          className="text-2xl font-semibold text-gray-900 text-center mb-3"
        >
          Frequently Asked Questions About Sobha Aurelia
        </h2>
        <div className="space-y-6 text-gray-800">
          <div className="w-full h-px bg-gray-200 mb-5" />
        </div>
        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">1. Where is Sobha Aurelia located?</h3>

  <p>
    <strong>Sobha Aurelia</strong> is proposed in <ExtLink href={`${WIKI}Sarjapur`}><strong>Sarjapur</strong></ExtLink>, <ExtLink href={`${WIKI}Bangalore`}><strong>Bangalore</strong></ExtLink>, a prominent residential corridor with connectivity to major employment hubs, educational institutions, healthcare facilities, shopping areas and important road networks. See the <IntLink href="/location">Sobha Aurelia location page</IntLink> for details.
  </p>

  <h3 className="text-xl font-bold">2. What BHK configurations are planned at Sobha Aurelia?</h3>

  <p>
    Sobha Aurelia is planned to offer <IntLink href="/floor-plan"><strong>2, 3 and 4 BHK apartments</strong></IntLink>, with 2 BHK prices expected from <IntLink href="/price"><strong>₹1.2 Cr*</strong></IntLink>. These configurations are intended to provide options for different family sizes, lifestyle preferences and space requirements.
  </p>

  <h3 className="text-xl font-bold">3. How large is the Sobha Aurelia project?</h3>

  <p>
    The proposed Sobha Aurelia development covers <IntLink href="/master-plan"><strong>approximately 25 acres</strong></IntLink> in Sarjapur, with <strong>around 1,400 apartments</strong> planned. The large land parcel is planned as a sizeable residential community with apartments and associated common spaces.
  </p>

  <h3 className="text-xl font-bold">4. What is the proposed possession date of Sobha Aurelia?</h3>

  <p>
    The currently indicated possession timeline for Sobha Aurelia is <strong>December 2032</strong>. The actual possession commitment will be governed by the registered project timeline, applicable approvals and the terms specified in the final Agreement for Sale.
  </p>

  <h3 className="text-xl font-bold">5. Does Sobha Aurelia offer Vastu-oriented apartment planning?</h3>

  <p>
    The project information describes Sobha Aurelia apartments as incorporating <strong><ExtLink href={`${WIKI}Vastu_shastra`}>Vastu</ExtLink> principles along with practical space planning</strong> for contemporary family living. Buyers should verify the specific Vastu features and apartment layouts against the final floor plans and official project documents.
  </p>

  <h3 className="text-xl font-bold">6. Why is Sarjapur a suitable location for working professionals?</h3>

  <p>
    Sarjapur provides access to several important employment and technology destinations across Bangalore. The location connects with the <strong>Sarjapur IT corridor</strong>, the <ExtLink href={`${WIKI}Outer_Ring_Road,_Bangalore`}><strong>Outer Ring Road</strong></ExtLink>, <ExtLink href={`${WIKI}Whitefield,_Bangalore`}><strong>Whitefield</strong></ExtLink> and <ExtLink href={`${WIKI}Electronic_City`}><strong>Electronic City</strong></ExtLink>, making it relevant for professionals working across different business and technology hubs.
  </p>

  <h3 className="text-xl font-bold">7. What should buyers verify before booking Sobha Aurelia?</h3>

  <p>
    Before booking an apartment, buyers should review the latest <strong>RERA information, approved plans, project specifications, apartment area, payment schedule, Agreement for Sale, applicable charges and possession timeline</strong>. The final details of the selected apartment, tower and project phase should always be checked against the relevant official documentation, including the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink>. For the latest details, <IntLink href="/contact">contact our team</IntLink>.
  </p>
</div>
      </div>
    </section>
  );
}
