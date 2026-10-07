/* eslint-disable react/no-unescaped-entities */
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

const LAST_UPDATED = "7 October 2026";

const cell = "border border-gray-300 px-4 py-3 align-top";
const headCell = "border border-gray-300 px-4 py-3 font-semibold";

const keyPoints = [
  "This is not Sobha Limited's official website.",
  "Prices, plans, unit counts and dates shown here are indicative and can change.",
  "Pictures and plans are representational, not photographs of the finished project.",
  "Nothing here is an offer, a contract or investment advice.",
];

const changeable = [
  [<IntLink key="p" href="/price">Prices</IntLink>, "₹1.2 Cr* is an indicative starting price. Taxes, registration and other charges are extra unless stated."],
  ["Unit count", "Approximately 1,400 homes. Tentative."],
  ["Possession", "December 2032. Proposed, not confirmed."],
  [<IntLink key="f" href="/floor-plan">Floor plans</IntLink>, "Indicative. Final layouts are those in the approved plans."],
  [<IntLink key="m" href="/master-plan">Master plan</IntLink>, "Land area and site layout may be revised."],
  [<IntLink key="a" href="/amenities">Amenities</IntLink>, "Planned facilities may be added, removed or altered."],
  ["Availability", "Units shown as available may already be booked."],
];

const faqs = [
  ["Is the price on this site the final price?", "No. ₹1.2 Cr* is an indicative starting figure. What you finally pay depends on the unit, the floor, extra charges and taxes, so ask for the latest cost sheet before you plan your budget."],
  ["Are the project pictures real?", "Most of them are artistic impressions that show the intended design. The finished buildings may look different in layout, colour, materials and landscaping."],
  ["Can I book a home through this website?", "No. The site is for research and enquiries only. Bookings happen solely through the developer's official application form and agreement."],
  ["Is this Sobha's own website?", <>No. It is run by a RERA-authorised real estate agent. Sobha's official website is <ExtLink href="https://www.sobha.com/">sobha.com</ExtLink>.</>],
];

function DisclaimerPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Disclaimer"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Sobha Aurelia Website Disclaimer – Please Read Before You Rely on Our Information
          </h1>
          <p className="mt-2 text-sm text-gray-600 text-center">
            Last updated: {LAST_UPDATED}
          </p>
          <div className="mt-6 space-y-8 text-gray-800">
            <p>
              Using <IntLink href="/"><strong>www.sobhaaurelia.com</strong></IntLink> means you accept the terms on this page. Please go through them before acting on anything you read here.
            </p>

            <div className="border-l-4 border-primary bg-gray-50 px-5 py-4">
              <p className="font-semibold">The key points in brief:</p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                {keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Who Runs This Website</h2>
              <p className="mt-4">
                This site is an <strong>independent information portal run by a RERA-authorised real estate agent</strong>. It is <strong>not Sobha Limited's official website</strong>, and the developer does not operate it. We publish it to help buyers learn about <strong>Sobha Aurelia</strong>, the proposed residential project in <strong>Sarjapur, Bangalore</strong>, and to put interested buyers in touch with the sales team.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Information That May Change</h2>
              <p className="mt-4">
                We try hard to keep this site accurate and up to date, but project details are <strong>indicative and can change without notice</strong>. In particular:
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr>
                      <th className={headCell}>Detail</th>
                      <th className={headCell}>What You Should Know</th>
                    </tr>
                  </thead>
                  <tbody>
                    {changeable.map(([item, note], i) => (
                      <tr key={i}>
                        <td className={`${cell} font-medium w-1/4`}>{item}</td>
                        <td className={cell}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">About the Pictures, Plans and Maps</h2>
              <p className="mt-4">
                All images, renderings, floor plans, master plans and maps are <strong>representational only</strong>. Many are artistic impressions prepared before construction, not photographs of the finished project, and the final layouts, finishes, landscaping and specifications may differ. The only specifications that apply to your home are those in the developer's <strong>agreement for sale</strong> and approved plans.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">This Website Is Not an Offer</h2>
              <p className="mt-4">
                Nothing published here is an <strong>offer, an invitation to offer or a contract</strong>. Visiting the site or sending an enquiry does not create any legal relationship between you, this website and the developer. A booking is confirmed only through the developer's official application and documents.
              </p>
              <p className="mt-4 font-semibold">Before you pay anything:</p>
              <ol className="mt-2 list-decimal space-y-2 pl-6">
                <li>Check the project's registration and approved details on the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink>, as provided for under the <ExtLink href="https://en.wikipedia.org/wiki/Real_Estate_(Regulation_and_Development)_Act,_2016">Real Estate (Regulation and Development) Act, 2016</ExtLink>.</li>
                <li>Take independent legal and financial advice.</li>
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Not Investment Advice</h2>
              <p className="mt-4">
                What we write about Sarjapur, <IntLink href="/bangalore">Bangalore</IntLink>, infrastructure or the property market is general information and <strong>not investment advice</strong>. Property prices and rents can go down as well as up, and every purchase decision is yours alone.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Limits on Our Liability</h2>
              <p className="mt-4">
                As far as the law allows, the people who run this website are <strong>not liable for any direct or indirect loss or damage</strong> that comes from using or relying on information published here. This includes errors, omissions and changes made by the developer.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Names and Logos</h2>
              <p className="mt-4">
                "Sobha", "Sobha Limited", "Sobha Aurelia" and related names and logos belong to their respective owners. We use them only to identify the project we describe. Their use does not suggest ownership, endorsement or any official link beyond our role as an authorised agent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Links to Outside Websites</h2>
              <p className="mt-4">
                We link to other websites, such as Wikipedia, government portals and the developer's official site. We have no control over them and cannot be held responsible for their content, accuracy or availability.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Details You Share With Us</h2>
              <p className="mt-4">
                Information you send through our enquiry forms may be passed to the developer or its authorised sales team so they can respond to you. Our <IntLink href="/privacy-policy">Privacy Policy</IntLink> explains how this information is handled.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold">Quick Answers</h2>
              <div className="mt-4 space-y-4">
                {faqs.map(([q, a]) => (
                  <div key={q} className="border-l-4 border-primary pl-4">
                    <p><strong>Q: {q}</strong></p>
                    <p className="mt-1">A: {a}</p>
                  </div>
                ))}
              </div>
            </div>

            <p>
              Want the current price list, cost sheet or availability, or need to arrange a site visit? Contact our team through the <IntLink href="/contact">contact page</IntLink>.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default DisclaimerPage;
