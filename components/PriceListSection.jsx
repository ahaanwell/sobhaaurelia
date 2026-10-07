/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import DownloadCostSheetActions from "./DownloadCostSheetActions";

const priceData = [
  { type: "2 BHK",        size: "On Request",    price: "₹ 1.2 Cr* onwards" },
  { type: "3 BHK",        size: "On Request",  price: "On Request" },
  { type: "4 BHK",  size: "On Request",  price: "On Request" },
];

export default function PriceListSection() {

  return (
    <section
      id="price-table"
      aria-labelledby="price-list-heading"
      className="w-full bg-white pt-14"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="price-list-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Price
        </h2>
        <div className="w-full h-px bg-gray-200 mb-5" />

        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    The current information available for <IntLink href="/price"><strong>Sobha Aurelia</strong></IntLink> in <ExtLink href="https://en.wikipedia.org/wiki/Sarjapur"><strong>Sarjapur</strong></ExtLink> does not include an officially announced apartment price. As a result, the pricing for the proposed <IntLink href="/floor-plan"><strong>2, 3, and 4 BHK homes</strong></IntLink> should be treated as <strong>Price on Request</strong> until the developer releases an official price list or cost sheet.
  </p>

  <p>
    The eventual cost of an apartment can vary according to several factors. These may include the size of the unit, floor on which it is located, tower, apartment orientation, views, parking allocation, and other charges applicable to the purchase. Any unofficial or preliminary quotations available before the formal launch should therefore not be considered the final project price.
  </p>
</div>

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
        <div className="mt-6 space-y-6">
          <div className="space-y-6 text-gray-800">
  <p>
    A detailed cost structure is expected to become available when <strong>Sobha Aurelia</strong> enters its formal sales phase. The final cost sheet may include the apartment's base price along with applicable floor-rise charges, parking costs, maintenance-related deposits, statutory charges, taxes, registration expenses, and other fees, depending on the final terms.
  </p>

  <h3 className="text-2xl font-bold">
    Factors That May Determine Sobha Aurelia Apartment Prices
  </h3>

  <p>
    The price of a home is generally influenced by more than its bedroom count. Two apartments with the same BHK configuration may have different prices because of variations in their size, location within the tower, floor level, orientation, or other specifications.
  </p>

  <p>
    For instance, a larger 2 BHK apartment may have a higher price than a smaller 2 BHK unit. Similarly, two 3 BHK homes could have different prices if one offers a larger balcony, additional utility space, a different orientation, or a more preferred location within the development.
  </p>

  <p>
    The floor level can also play a role in determining the final apartment cost. Buyers may have different preferences for lower, middle, or higher floors based on views, privacy, accessibility, and other considerations. If applicable, the official price sheet will clarify whether floor-rise charges or other location-specific premiums are included.
  </p>

  <p>
    Parking arrangements can also contribute to the overall purchase cost. Depending on the final sales structure, buyers may need to account for maintenance deposits, infrastructure or clubhouse-related charges, registration costs, taxes, and other statutory or applicable fees.
  </p>

  <p>
    For this reason, prospective buyers should evaluate the <strong>complete Sobha Aurelia cost sheet</strong> rather than considering only the quoted base price of an apartment.
  </p>

  <h3 className="text-2xl font-bold">
    2 BHK Apartments at Sobha Aurelia
  </h3>

  <p>
    The proposed 2 BHK homes are expected to provide a relatively compact residential option within Sobha Aurelia. These apartments may appeal to couples, smaller families, and buyers who want a modern home without the additional space associated with larger configurations.
  </p>

  <p>
    The exact apartment layouts have not yet been finalized in the information currently available. Once the official floor plans are released, buyers can evaluate the arrangement of bedrooms, living and dining areas, kitchen, bathrooms, balconies, and utility spaces.
  </p>

  <p>
    When comparing these homes, it is also important to review the <strong>carpet area and saleable area</strong> rather than relying only on the overall advertised size.
  </p>

  <h3 className="text-2xl font-bold">
    3 BHK Apartments at Sobha Aurelia
  </h3>

  <p>
    The proposed 3 BHK residences are expected to provide an additional level of flexibility for families requiring more living space. A three-bedroom layout can accommodate children, parents, guests, or a dedicated work-from-home area, depending on the household's needs.
  </p>

  <p>
    The final floor plans will provide greater clarity about how efficiently the available space is arranged. Buyers should check details such as bedroom dimensions, attached bathrooms, utility areas, balcony sizes, and the relationship between the living and dining spaces once the official plans are published.
  </p>

  <h3 className="text-2xl font-bold">
    4 BHK Apartments at Sobha Aurelia
  </h3>

  <p>
    The proposed 4 BHK residences are expected to represent the larger home configurations within Sobha Aurelia. These apartments may be suitable for larger households and buyers who prefer additional bedrooms, generous living areas, and greater separation between private and common spaces.
  </p>

  <p>
    Before making a purchase decision, prospective buyers should review the official floor plans carefully. Important points to consider include bedroom dimensions, bathroom arrangements, balconies, utility areas, storage provisions, apartment orientation, and the number and type of parking spaces provided.
  </p>

  <p>
    Until an official price list is released, the <strong>Sobha Aurelia apartment prices should be described as "Price on Request."</strong> Unverified pricing should not be presented as the confirmed project rate.
  </p>

  <h3 className="text-2xl font-bold">
    Which Sobha Aurelia Configuration May Suit You?
  </h3>

  <p>
    Sobha Aurelia is planned to offer three primary apartment configurations, allowing prospective buyers to consider a home according to their household size and space requirements.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">
            Configuration
          </th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">
            Size
          </th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">
            Potentially Suitable For
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-3">2 BHK</td>
          <td className="border border-gray-300 px-4 py-3">To Be Announced</td>
          <td className="border border-gray-300 px-4 py-3">
            Couples and smaller families seeking a practical residence
          </td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">3 BHK</td>
          <td className="border border-gray-300 px-4 py-3">To Be Announced</td>
          <td className="border border-gray-300 px-4 py-3">
            Families requiring additional bedrooms and flexible living space
          </td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">4 BHK</td>
          <td className="border border-gray-300 px-4 py-3">To Be Announced</td>
          <td className="border border-gray-300 px-4 py-3">
            Larger families seeking expansive premium residences
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    A <strong>2 BHK</strong> may be appropriate for buyers who need essential living spaces in a more compact configuration. A <strong>3 BHK</strong> provides an additional room that can be used for children, guests, parents, or a home office. The <strong>4 BHK</strong> option is intended for households that require more bedrooms and larger overall living areas.
  </p>

  <p>
    The final suitability of each configuration will depend on the approved apartment sizes, floor plans, specifications, and pricing released for Sobha Aurelia.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">
    Sobha Aurelia Cost Sheet, Payment Plan & Offers
  </h2>

  <p>
    The official <strong>Sobha Aurelia cost sheet has not been released yet</strong>. Once the project enters its formal sales stage, the developer is expected to provide a detailed breakup of the apartment price along with the additional costs that may apply to the purchase.
  </p>

  <p>
    The payment schedule will also be confirmed by the developer. Depending on the project's launch timeline and construction progress, the final payment structure may be organized around booking, agreement milestones, and construction-linked installments.
  </p>

  <h3 className="text-2xl font-bold">
    Charges Expected in the Cost Sheet
  </h3>

  <p>
    Before making any financial commitment, prospective buyers should review the official cost sheet and verify the complete amount payable. The final document may include details such as:
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Basic apartment price</li>
    <li>Floor-rise or floor-preference charges</li>
    <li>Parking-related charges</li>
    <li>Applicable <ExtLink href="https://cbic-gst.gov.in/">GST</ExtLink></li>
    <li>Maintenance deposits or corpus fund</li>
    <li><ExtLink href="https://igr.karnataka.gov.in/">Stamp duty and registration</ExtLink> expenses</li>
    <li>Infrastructure or other project-related charges</li>
    <li>Other applicable statutory or administrative fees</li>
  </ul>

  <h3 className="text-xl font-bold">
    Sobha Aurelia Payment Plan
  </h3>

  <p>
    The official payment plan for Sobha Aurelia is yet to be announced. Once available, it should explain the amount payable at different stages of the purchase and construction process.
  </p>

  <p>
    Depending on the project's development schedule, the payment structure may include an initial booking amount followed by installments linked to specific construction or agreement milestones.
  </p>

  <p>
    Buyers should rely on the developer's official payment schedule rather than unofficial installment structures circulated before the formal launch. The applicable payment terms may vary depending on the selected apartment, booking stage, and final agreement.
  </p>

  <h3 className="text-xl font-bold">
    Sobha Aurelia Offers and Early-Buyer Benefits
  </h3>

  <p>
    Any introductory offers, launch-period incentives, discounts, or early-booking benefits for Sobha Aurelia will depend on the terms officially announced by the developer.
  </p>

  <p>
    Since the project is still at an early stage, no unverified offer or promotional price should be treated as confirmed. Prospective buyers should check the applicable terms, validity period, eligibility conditions, and exclusions before relying on any offer.
  </p>

  <p>
    Once the official cost sheet and payment plan are released, buyers will have a clearer understanding of the <strong>total acquisition cost, installment schedule, applicable charges, and available offers</strong> for Sobha Aurelia. To plan your monthly outgo, try the EMI calculator below, and <IntLink href="/contact">contact our team</IntLink> for the latest cost sheet.
  </p>
</div>
        </div>
      </div>
    </section>
  );
}