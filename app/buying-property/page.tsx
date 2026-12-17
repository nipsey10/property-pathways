import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buying Property",
  description:
    "Start a property enquiry and explore practical considerations for buyers across international markets.",
};

const buyerForm =
  "https://docs.google.com/forms/d/e/1FAIpQLSd9vZIUEO8GPKPBilvO-SHppmC_LYO7KlSZlxkJLU-Mruhb2A/viewform";

export default function BuyingPropertyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">For buyers</p>
          <h1 className="serif">Make your next move an informed one.</h1>
          <p>
            Start with the questions that matter to you. Share your interests and use reliable
            local guidance to understand the process in your chosen market.
          </p>
          <a className="button-primary mt-7" href={buyerForm} target="_blank" rel="noreferrer">
            Register as a buyer <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <section className="section-pad">
        <div className="content-width">
          <p className="eyebrow">A useful starting point</p>
          <h2 className="serif mt-3 max-w-3xl text-4xl text-[#071B33] md:text-5xl">
            Prepare for a thoughtful property search.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Clarify your priorities", "Consider location, property type, intended use and the questions you need answered."],
              ["Understand local steps", "Processes, costs and legal requirements can differ by country and by transaction."],
              ["Verify with professionals", "Speak with qualified and appropriately authorised local legal, tax and property professionals before making decisions."],
            ].map(([title, copy], index) => (
              <article key={title} className="border border-[#e7e4dc] p-6">
                <span className="eyebrow">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-[#071B33]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#65717e]">{copy}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 border-l-2 border-[#C9A34A] bg-[#F7F6F2] p-5 text-sm leading-7 text-[#65717e]">
            This website offers general property information and an enquiry route. It does not
            provide legal, financial or investment advice, and does not promise buyer
            representation, negotiation or brokerage services.
          </div>
        </div>
      </section>
      <section className="bg-[#071B33] px-5 py-16 text-center text-white">
        <p className="eyebrow">Tell us what you are looking for</p>
        <h2 className="serif mt-3 text-4xl">Register your enquiry.</h2>
        <a className="button-primary mt-7" href={buyerForm} target="_blank" rel="noreferrer">
          Open buyer registration <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}
