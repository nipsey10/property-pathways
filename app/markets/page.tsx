import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "International Markets",
  description:
    "Explore introductory property information for the United States, United Kingdom, Dubai and Africa.",
};

const markets = [
  {
    id: "united-states",
    name: "United States",
    image: "/images/united-states.jpg",
    introduction:
      "The United States encompasses varied local property markets and processes. A property's location can shape the relevant rules, transaction steps and professionals involved.",
    considerations: [
      "Understand local and state-level requirements for the area you are considering.",
      "Ask qualified professionals about transaction steps, ownership structures and related costs.",
      "Verify property information and any applicable disclosures independently.",
    ],
  },
  {
    id: "united-kingdom",
    name: "United Kingdom",
    image: "/images/united-kingdom.jpg",
    introduction:
      "The UK property process can involve distinct legal and practical stages. The details may differ between England and Wales, Scotland, and Northern Ireland.",
    considerations: [
      "Confirm the relevant jurisdiction and its property-purchase process.",
      "Discuss title, searches, surveys, taxes and conveyancing with local professionals.",
      "Check current requirements and property details before making a commitment.",
    ],
  },
  {
    id: "dubai",
    name: "Dubai",
    image: "/images/dubai.jpg",
    introduction:
      "Dubai has its own property framework and transaction procedures. Buyers and owners should use current official resources and appropriately authorised local advisers.",
    considerations: [
      "Confirm applicable ownership rules for the specific location and property type.",
      "Understand registration, transaction and ongoing ownership responsibilities.",
      "Verify any parties and documentation through relevant official channels.",
    ],
  },
  {
    id: "africa",
    name: "Africa",
    image: "/images/africa.jpg",
    introduction:
      "Africa is a continent of many countries, legal systems and property contexts. Any enquiry should be considered in the context of its specific country and locality.",
    considerations: [
      "Identify the country and local area, then establish the applicable land and ownership framework.",
      "Seek independent local legal advice and confirm all title and transaction documentation.",
      "Check currency, tax, residency and cross-border requirements with qualified advisers.",
    ],
  },
];

export default function MarketsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">International markets</p>
          <h1 className="serif">Four regions. Many local pathways.</h1>
          <p>
            Start exploring the United States, United Kingdom, Dubai and Africa. Each place has
            its own property context, processes and professional requirements.
          </p>
        </div>
      </section>
      <section className="section-pad bg-[#F7F6F2]">
        <div className="content-width space-y-8">
          {markets.map((market, index) => (
            <article
              id={market.id}
              key={market.id}
              className="scroll-mt-24 overflow-hidden border border-[#e7e4dc] bg-white"
            >
              <div
                className={`grid md:grid-cols-2 ${index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}
              >
                <div
                  role="img"
                  aria-label={`${market.name} property context`}
                  className="market-image min-h-64"
                  style={{ backgroundImage: `url("${market.image}")` }}
                />
                <div className="p-6 md:p-10">
                  <p className="eyebrow">Market overview</p>
                  <h2 className="serif mt-3 text-3xl text-[#071B33] md:text-4xl">{market.name}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#65717e]">{market.introduction}</p>
                  <h3 className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-[#071B33]">
                    Points to consider
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {market.considerations.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-[#65717e]">
                        <span className="mt-1 text-[#C9A34A]" aria-hidden="true">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="content-width mt-8 text-xs leading-6 text-[#65717e]">
          These market overviews are general information only. They are not property listings,
          market forecasts, legal or financial advice, or a substitute for current independent
          local guidance.
        </p>
      </section>
      <section className="section-pad text-center">
        <p className="eyebrow">Have a question?</p>
        <h2 className="serif mt-3 text-4xl text-[#071B33]">Tell us what you would like to know.</h2>
        <Link href="/contact" className="button-primary mt-7">Make an enquiry</Link>
      </section>
    </>
  );
}
