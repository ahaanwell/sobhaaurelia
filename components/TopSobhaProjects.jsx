/* eslint-disable react/no-unescaped-entities */
import { ExtLink, IntLink } from "./SeoLinks";

const topProjects = [
  {
    name: "Sobha One World",
    area: "Hoskote, East Bangalore",
    intro: (
      <>
        Positioned opposite the Hoskote Toll Plaza near <ExtLink href="https://en.wikipedia.org/wiki/Hoskote">Hoskote</ExtLink>, <strong>Sobha One World</strong> is by far the largest project on this list, with a land parcel of <strong>350 acres</strong> in East Bangalore. The themed township brings together <strong>3,484 Vaastu-compliant homes</strong> in 1 to 4 BHK formats, and entry prices begin at <strong>₹1.09 Cr</strong>.
      </>
    ),
    facts: [
      ["Price from", "₹1.09 Cr"],
      ["Homes planned", "3,484 Vaastu-compliant units in 1, 2, 3 & 4 BHK"],
      ["Land parcel", "350 acres"],
      ["Building height", "3B + GF + 46"],
      ["Nearest metro", "Kadugudi–Whitefield Metro Station"],
      ["RERA status", "Awaited (pre-launch)"],
      ["Expected handover", "2031 onwards (tentative)"],
    ],
  },
  {
    name: "Sobha Liora",
    area: "Whitefield",
    intro: (
      <>
        Buyers who prefer a smaller, low-density community often shortlist <strong>Sobha Liora</strong> at Immadihalli, <ExtLink href="https://en.wikipedia.org/wiki/Whitefield,_Bangalore">Whitefield</ExtLink>. Roughly <strong>420 homes</strong> in 3, 3.5 and 4 BHK layouts are planned on a <strong>7-acre</strong> site, and close to <strong>80% of the land stays open</strong>.
      </>
    ),
    facts: [
      ["Price from", "On request"],
      ["Homes planned", "About 420 units in 3, 3.5 & 4 BHK"],
      ["Land parcel", "7 acres with around 80% open space"],
      ["Building height", "4 towers, 2B + G + 17 floors"],
      ["Approvals", "RERA & BBMP approved"],
      ["Launch stage", "Pre-launch, by Sobha Group"],
      ["Expected handover", "December 2030"],
    ],
  },
  {
    name: "Sobha Hennur",
    area: "Hennur Main Road, North Bangalore",
    intro: (
      <>
        Set on Hennur Main Road, <strong>Sobha Hennur</strong> is one of the biggest residential launches in North Bangalore, with a total land parcel of <strong>45 acres</strong>, of which the first phase takes up about <strong>17 acres</strong>. More than <strong>4,400 homes</strong> are planned, with prices starting at <strong>₹2.40 Cr</strong>.
      </>
    ),
    facts: [
      ["Price from", "₹2.40 Cr"],
      ["Homes planned", "4,400+ units in 2, 3, 3.5 & 4 BHK"],
      ["Unit sizes", "1,500 – 2,230 sq. ft."],
      ["Land parcel", "45 acres (Phase 1 about 17 acres)"],
      ["RERA status", "Under process"],
      ["Launch stage", "Pre-launch, by SOBHA Limited"],
      ["Expected handover", "By 2030"],
    ],
  },
  {
    name: "Sobha Neopolis",
    area: "Panathur Road, Marathahalli-ORR",
    intro: (
      <>
        Designed around a Greek architectural theme, <strong>Sobha Neopolis</strong> is located on Panathur Road, close to the <ExtLink href="https://en.wikipedia.org/wiki/Marathahalli">Marathahalli</ExtLink>–Outer Ring Road corridor. Its <strong>25.86-acre</strong> site holds <strong>19 towers with 1,875 apartments</strong>, and with handover set for <strong>December 2027</strong>, it has the earliest stated possession of the five.
      </>
    ),
    facts: [
      ["Price from", "₹95 Lakhs*"],
      ["Homes planned", "1,875 apartments in 19 high-rise towers"],
      ["Land parcel", "25.86 acres with around 78% open space"],
      ["Building height", "2 basements + ground + 18 floors"],
      ["Address", "Panathur Road, Off Marathahalli-ORR, Bengaluru 560087"],
      ["RERA number", "PRM/KA/RERA/1251/446/PR/200923/006269"],
      ["Launch stage", "New launch, by Sobha Limited"],
      ["Expected handover", "December 2027"],
    ],
  },
  {
    name: "Sobha Madison Heights",
    area: "Electronic City, Hosur Road",
    intro: (
      <>
        On Main Hosur Road in the Attibele Industrial Area, a short drive from <ExtLink href="https://en.wikipedia.org/wiki/Electronic_City">Electronic City</ExtLink>, <strong>Sobha Madison Heights</strong> is a <strong>33-acre</strong> township with <strong>1,120 homes</strong> in 42-storey towers. At <strong>₹70 Lakhs</strong>, it has the lowest starting price in this comparison.
      </>
    ),
    facts: [
      ["Price from", "₹70 Lakhs"],
      ["Homes planned", "1,120 units in 1, 2, 3 & 4 BHK"],
      ["Unit sizes", "754 – 2,846 sq. ft. (super built-up)"],
      ["Land parcel", "33-acre township"],
      ["Building height", "42-storey towers"],
      ["Address", "Main Hosur Road, Attibele Industrial Area, Bengaluru 562107"],
      ["RERA number", "PRM/KA/RERA/1251/308/PR/230125/007420 || 007421"],
    ],
  },
];

const comparison = [
  { name: "Sobha Aurelia", location: "Sarjapur", area: "~25 Acres", units: "~1,400", price: "₹1.2 Cr*", possession: "Dec 2032" },
  { name: "Sobha One World", location: "Off Hoskote", area: "350 Acres", units: "3,484", price: "₹1.09 Cr", possession: "2031 onwards" },
  { name: "Sobha Liora", location: "Whitefield", area: "7 Acres", units: "~420", price: "On Request", possession: "Dec 2030" },
  { name: "Sobha Hennur", location: "Hennur Main Road", area: "45 Acres", units: "4,400+", price: "₹2.40 Cr", possession: "By 2030" },
  { name: "Sobha Neopolis", location: "Panathur Road", area: "25.86 Acres", units: "1,875", price: "₹95 Lakhs*", possession: "Dec 2027" },
  { name: "Sobha Madison Heights", location: "Electronic City", area: "33 Acres", units: "1,120", price: "₹70 Lakhs", possession: "Yet to be announced" },
];

/** Two-column table, also used by the Bangalore page. */
export function DetailsTable({ rows }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-left text-gray-800 text-sm md:text-base">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-3 font-semibold">
              Feature
            </th>
            <th className="border border-gray-300 px-4 py-3 font-semibold">
              Details
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <td className="border border-gray-300 px-4 py-3">{label}</td>
              <td className="border border-gray-300 px-4 py-3 [overflow-wrap:anywhere]">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The five project write-ups, each with an h3, a short intro and a bullet list of key facts. */
export function TopProjectsList() {
  return topProjects.map((project) => (
    <div key={project.name}>
      <h3 className="mt-8 text-xl font-semibold text-gray-800">
        {project.name} – {project.area}
      </h3>
      <p className="mt-3 text-gray-800">{project.intro}</p>
      <p className="mt-3 font-semibold text-gray-800">Key facts:</p>
      <ul className="mt-2 list-disc pl-6 space-y-1 text-gray-800">
        {project.facts.map(([label, value]) => (
          <li key={label} className="wrap-anywhere">
            <strong>{label}:</strong> {value}
          </li>
        ))}
      </ul>
    </div>
  ));
}

/** Sobha Aurelia compared with the five projects, plus the verification note. */
export function ProjectsComparison() {
  return (
    <>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm md:text-base">
          <thead>
            <tr className="border bg-primary text-white border-gray-200">
              <th className="py-2 px-2 font-bold text-left">Project Name</th>
              <th className="py-2 px-2 font-bold text-left">Price From</th>
              <th className="py-2 px-2 font-bold text-left">Micro-market</th>
              <th className="py-2 px-2 font-bold text-left">Handover</th>
              <th className="py-2 px-2 font-bold text-left">Homes</th>
              <th className="py-2 px-2 font-bold text-left">Site Size</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.name} className="border-b border-gray-300 hover:bg-gray-50 transition">
                <td className="py-2 px-2 font-semibold text-gray-800">{row.name}</td>
                <td className="py-2 px-2 text-primary font-medium">{row.price}</td>
                <td className="py-2 px-2 text-gray-800">{row.location}</td>
                <td className="py-2 px-2 text-gray-800">{row.possession}</td>
                <td className="py-2 px-2 text-gray-800">{row.units}</td>
                <td className="py-2 px-2 text-gray-800">{row.area}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-gray-800">
        All figures above are indicative and may be revised by the developer. Before you book, check each project's registration on the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink> and get the latest price sheet and specifications directly from Sobha.
      </p>
    </>
  );
}

/** Home page section. */
export default function TopSobhaProjects() {
  return (
    <section
      id="top-sobha-projects"
      aria-labelledby="top-sobha-projects-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="top-sobha-projects-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          5 Popular Sobha Projects Across Bangalore
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />

        <p className="text-gray-800">
          If you are considering <strong>Sobha Aurelia</strong> in <IntLink href="/location"><strong>Sarjapur</strong></IntLink>, it helps to see what else <ExtLink href="https://www.sobha.com/"><strong>Sobha Limited</strong></ExtLink> is building in <ExtLink href="https://en.wikipedia.org/wiki/Bangalore"><strong>Bangalore</strong></ExtLink>. The five <strong>Sobha projects in Bangalore</strong> below cover East, North and South Bangalore, and range from compact gated communities to large townships.
        </p>

        <h3 className="mt-8 text-xl font-semibold text-gray-800">
          Sobha Aurelia vs Other Sobha Projects – At a Glance
        </h3>

        <ProjectsComparison />

        <TopProjectsList />

        <p className="mt-8 text-gray-800">
          Want a wider view of the city? Explore our guide to <IntLink href="/bangalore">life in Bangalore and the leading Sobha developments</IntLink>.
        </p>
      </div>
    </section>
  );
}
