/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import DownloadCostSheetActions from "@/components/DownloadCostSheetActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

const priceData = [
  { type: "2 BHK", size: "1,200–1,300 sq. ft.", price: "₹1.2 Cr* onwards" },
  { type: "3 BHK", size: "1,600–1,900 sq. ft.", price: "₹1.6 Cr* onwards" },
  { type: "4 BHK", size: "2,100–2,680 sq. ft.", price: "₹2.1 Cr* onwards" },
];

function PricePage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Price"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Sobha Aurelia Price – 2, 3 & 4 BHK Apartment Cost in Sarjapur, Bangalore
          </h1>
          <DownloadActions/>
          <div className="space-y-6 text-gray-800 mt-6">
  <p>
    The <strong>Sobha Aurelia Price</strong> is an important consideration for homebuyers evaluating this proposed residential apartment development in <ExtLink href="https://en.wikipedia.org/wiki/Sarjapur"><strong>Sarjapur</strong></ExtLink>, <ExtLink href="https://en.wikipedia.org/wiki/Bangalore"><strong>Bangalore</strong></ExtLink>. Developed by <ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink>, <IntLink href="/"><strong>Sobha Aurelia</strong></IntLink> is planned across <IntLink href="/master-plan"><strong>approximately 25 acres</strong></IntLink> and is expected to offer <IntLink href="/floor-plan"><strong>2, 3, and 4 BHK apartments</strong></IntLink>, with 2 BHK prices expected from <strong>₹1.2 Cr*</strong>.
  </p>

  <p>
    <strong>Approximately 1,400 residential units</strong> are tentatively proposed, with possession currently indicated for <strong>December 2032</strong>. The apartment sizes and starting prices shown here are indicative; the developer's official apartment-wise price list, approved plans, <IntLink href="/how-much-is-the-booking-amount">booking amount</IntLink>, and detailed payment schedule are still to be confirmed.
  </p>

  <p>
    Buyers should therefore refer to the latest official <IntLink href="/cost-sheet">cost sheet</IntLink> before estimating the complete purchase cost or comparing different apartment configurations. The final payable amount may also include applicable taxes, registration expenses, maintenance deposits, and other project-specific charges.
  </p>

  <h2 className="text-2xl font-bold">Sobha Aurelia Price Overview</h2>
  <div className="flex flex-col lg:flex-row gap-0 ">

<div className="flex-1 overflow-x-auto">
  <table
    className="w-full text-sm md:text-base"
    role="table"
    aria-label="Apartment types and pricing"
  >
    <thead>
      <tr className="border bg-primary text-white border-gray-200">
        <th className="py-1 px-2 font-bold text-center w-1/4">Unit Type</th>
        <th className="py-1 px-2 font-bold text-center w-1/3">Size</th>
        <th className="py-1 px-2 font-bold text-center w-1/3">Price</th>
      </tr>
    </thead>
    <tbody>
      {priceData.map((row, i) => (
        <tr
          key={i}
          className="border-b border-gray-300 hover:bg-gray-50 transition"
        >
          <td className="py-2 px-2 text-center text-black">{row.type}</td>
          <td className="py-2 px-2 text-center text-black">{row.size}</td>
          <td className="py-2 px-2 text-center font-medium text-primary">
            {row.price}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
          <div className="px-4 md:px-0">
            <img 
            className="w-full"
            loading="lazy"
            src="/images/costing-details.webp" alt="Sobha Aurelia price list and cost sheet, Sarjapur Bangalore" />
            <DownloadCostSheetActions/>
          </div>

        </div>
  <p>
    The price of an apartment can vary according to several factors, including its configuration, approved area, <IntLink href="/which-floor-is-best-for-buying-an-apartment">floor level</IntLink>, orientation, location within the development, and applicable project charges.
  </p>

  <p>
    Sobha Aurelia is proposed to offer 2, 3, and 4 BHK apartments, giving buyers different choices based on their space requirements. However, the proposed 25-acre development size and tentative unit count do not establish the selling price of individual apartments.
  </p>

  <p>
    The final apartment cost should be evaluated using the official price list, approved floor plans, applicable charges, and payment terms issued for the project.
  </p>

  <h3 className="text-xl font-bold">Sobha Aurelia Project Details</h3>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Project Specification</th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">Information</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Project Name</td>
          <td className="border border-gray-300 px-4 py-3"><IntLink href="/"><strong>Sobha Aurelia</strong></IntLink></td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Developer</td>
          <td className="border border-gray-300 px-4 py-3"><ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink></td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Location</td>
          <td className="border border-gray-300 px-4 py-3"><IntLink href="/location"><strong>Sarjapur, Bangalore</strong></IntLink></td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Project Type</td>
          <td className="border border-gray-300 px-4 py-3">Proposed Residential Apartments</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Total Land Area</td>
          <td className="border border-gray-300 px-4 py-3"><IntLink href="/master-plan"><strong>Approximately 25 Acres</strong></IntLink></td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Configurations</td>
          <td className="border border-gray-300 px-4 py-3"><IntLink href="/floor-plan"><strong>2, 3 &amp; 4 BHK</strong></IntLink></td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Total Units</td>
          <td className="border border-gray-300 px-4 py-3"><strong>Approximately 1,400</strong> (Tentative)</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Proposed Possession</td>
          <td className="border border-gray-300 px-4 py-3"><strong>December 2032</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Apartment Price</td>
          <td className="border border-gray-300 px-4 py-3">Awaiting Official Price List</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h2 className="text-2xl font-bold">Sobha Aurelia Price for 2 BHK Apartments</h2>

  <p>
    The proposed 2 BHK apartments may be suitable for smaller families, couples, or buyers looking for a two-bedroom residential configuration. The suitability of this option will depend on the final approved apartment size, internal layout, budget, and expected household requirements.
  </p>

  <p>
    The final price of a 2 BHK unit will depend on the specific apartment selected and the pricing structure released by the developer. Buyers should compare the <IntLink href="/carpet-area-vs-super-built-up-area">carpet area with the super built-up area</IntLink> to understand how much usable space the apartment provides.
  </p>

  <p>
    Before making a booking decision, buyers should obtain a written cost sheet covering the base apartment price, booking amount, payment milestones, taxes, and other applicable charges.
  </p>

  <h2 className="text-2xl font-bold">Sobha Aurelia Price for 3 BHK Apartments</h2>

  <p>
    The proposed 3 BHK configuration provides an additional bedroom compared with a 2 BHK layout and may appeal to families requiring more living space. The extra room can potentially be used for children, guests, work-from-home requirements, or other household purposes.
  </p>

  <p>
    The price of a 3 BHK apartment should be considered alongside its approved carpet area, overall layout, floor position, orientation, and unit-specific pricing.
  </p>

  <p>
    Buyers should review the final floor plan and official cost sheet before comparing different 3 BHK units. Apartment size alone should not be used to determine value without considering the actual usable area and layout efficiency.
  </p>

  <h2 className="text-2xl font-bold">Sobha Aurelia Price for 4 BHK Apartments</h2>

  <p>
    The proposed 4 BHK apartments are intended to provide a larger residential configuration for households requiring additional bedrooms and living space. This option may be considered by larger families or buyers who require separate areas for guests, work, hobbies, or other activities.
  </p>

  <p>
    The final cost will depend on the approved apartment dimensions and unit-specific pricing. Buyers should also consider maintenance deposits, applicable statutory charges, registration expenses, and other disclosed costs when evaluating the overall affordability of a 4 BHK apartment.
  </p>

  <p>
    A detailed comparison between apartment size, usable space, total cost, and household requirements can help buyers determine whether the larger configuration is appropriate for their budget.
  </p>

  <h2 className="text-2xl font-bold">Factors That May Influence Sobha Aurelia Apartment Prices</h2>

  <p>
    Apartment pricing is generally influenced by several factors rather than configuration alone. Understanding these elements can help buyers interpret the final price sheet once it becomes available.
  </p>

  <h3 className="text-xl font-bold">Apartment Configuration and Area</h3>

  <p>
    The proposed 2, 3, and 4 BHK apartments are expected to differ in size and layout. The final approved carpet area, super built-up area, and internal configuration can influence the overall apartment price.
  </p>

  <h3 className="text-xl font-bold">Floor Level and Apartment Position</h3>

  <p>
    The floor on which an apartment is located, its orientation, and its position within the building may influence unit-specific pricing depending on the developer's final pricing policy.
  </p>

  <h3 className="text-xl font-bold">Base Price and Additional Project Charges</h3>

  <p>
    The advertised base apartment price may not represent the complete amount payable. Buyers should verify whether the quoted price includes or excludes items such as parking, clubhouse or infrastructure-related charges, maintenance deposits, utilities, and other applicable project costs.
  </p>

  <h3 className="text-xl font-bold">Taxes and Registration Expenses</h3>

  <p>
    Government taxes such as <ExtLink href="https://cbic-gst.gov.in/">GST</ExtLink>, <ExtLink href="https://igr.karnataka.gov.in/">stamp duty and registration charges</ExtLink>, and other <IntLink href="/gst-stamp-duty-and-registration-charges">statutory expenses</IntLink> should be considered separately unless they are specifically included in the official quotation.
  </p>

  <h2 className="text-2xl font-bold">Sobha Aurelia Payment Plan and Booking Process</h2>

  <p>
    The payment structure for Sobha Aurelia should be confirmed from the latest official sales documentation. The available project information does not specify the booking amount, instalment schedule, or payment milestones.
  </p>

  <p>
    Before making a financial commitment, buyers should request a detailed written cost sheet that clearly explains the payment schedule and the conditions applicable to each stage of the purchase.
  </p>

  <h3 className="text-xl font-bold">Important Details to Verify</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li>Initial booking amount and applicable conditions.</li>
    <li>Agreement execution requirements.</li>
    <li>Payment milestones and instalment schedule.</li>
    <li>Construction-linked or other applicable payment structure.</li>
    <li>Taxes and statutory charges.</li>
    <li>Cancellation and refund terms.</li>
    <li>Possession-related payments.</li>
    <li>Maintenance or other applicable deposits.</li>
  </ul>

  <p>
    Reviewing these details in advance can help buyers understand their financial obligations throughout the purchase process.
  </p>

  <h2 className="text-2xl font-bold">Total Cost of Buying an Apartment at Sobha Aurelia</h2>

  <p>
    The complete acquisition cost should be calculated from the final written quotation rather than relying only on the advertised base apartment price.
  </p>

  <p>
    A buyer's overall budget may need to account for the quoted apartment price, applicable taxes, stamp duty, registration expenses, parking or other disclosed charges, maintenance deposits, and any additional project-specific costs.
  </p>

  <p>
    Since possession is currently proposed for December 2032, buyers should also review the payment schedule, agreement conditions, construction milestones, and possession-related terms before making a long-term financial commitment.
  </p>

  <h2 className="text-2xl font-bold">Is Sobha Aurelia Price Suitable for Your Budget?</h2>

  <p>
    Whether Sobha Aurelia fits a buyer's budget depends on household income, available savings, financing requirements, existing financial commitments, and the final apartment cost.
  </p>

  <p>
    Buyers comparing 2, 3, and 4 BHK options should evaluate the total payable amount together with the apartment's approved usable area and their expected residential needs. A larger configuration may provide additional space, but the higher purchase cost should be considered alongside long-term household expenses.
  </p>

  <p>
    For buyers planning to use <ExtLink href="https://en.wikipedia.org/wiki/Home_loan">home finance</ExtLink>, it is also useful to compare the expected monthly loan repayment (use the <IntLink href="/">EMI calculator on our home page</IntLink>) with existing financial obligations and other ownership costs.
  </p>

  <p>
    Since the official apartment-wise pricing is yet to be established in the available project information, buyers should rely on the latest official cost sheet rather than an unverified price estimate when making a purchase decision. Verify the project on the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink> and <IntLink href="/contact">contact our team</IntLink> for the current cost sheet.
  </p>
</div>
        </div>
      </main>
    </>
  );
}

export default PricePage;
