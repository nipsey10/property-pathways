import Link from "next/link";
import { MarketCard } from "@/components/market-card";

const buyerForm =
  "https://docs.google.com/forms/d/e/1FAIpQLSd9vZIUEO8GPKPBilvO-SHppmC_LYO7KlSZlxkJLU-Mruhb2A/viewform";
const propertyForm =
  "https://docs.google.com/forms/d/e/1FAIpQLSdDJz3Vzmk18Y-IJkQw19IBYiXLzuM1Ty1ucqJ84NJlxNZB8A/viewform?usp=publish-editor";

const markets = [
  {
    title: "United States",
    slug: "united-states",
    image: "/images/united-states.jpg",
    summary: "Explore a diverse property landscape and learn about local processes and resources.",
  },
  {
    title: "United Kingdom",
    slug: "united-kingdom",
    image: "/images/united-kingdom.jpg",
    summary: "Understand the stages, terminology and local considerations involved in a UK search.",
  },
  {
    title: "Dubai",
    slug: "dubai",
    image: "/images/dubai.jpg",
    summary: "Find introductory information about property enquiries and the Dubai market context.",
  },
  {
    title: "Africa",
    slug: "africa",
    image: "/images/africa.jpg",
    summary: "Discover a broad range of countries and property contexts across the African continent.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[38rem] overflow-hidden bg-[#071B33] text-white md:min-h-[43rem]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-home.jpg')" }}
          role="img"
          aria-label="Contemporary residential property"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B33]/95 via-[#071B33]/75 to-[#071B33]/25" />
        <div className="relative mx-auto flex min-h-[38rem] w-full max-w-[76rem] items-center px-5 py-16 md:min-h-[43rem] md:px-8">
          <div className="reveal max-w-3xl">
            <p className="eyebrow">United States · United Kingdom · Dubai · Africa</p>
            <h1 className="serif mt-6 text-[clamp(3.2rem,10vw,6.8rem)] leading-[0.94]">
              Find your way
              <br />
              <span className="text-[#E8D6A5]">to property.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">
              Clear information for your next property enquiry. Explore international markets,
              understand the process and take your next step with confidence.
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D6A5]">
              Know the market. Understand the process.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="button-primary" href={buyerForm} target="_blank" rel="noreferrer">
                Register as a buyer <span aria-hidden="true">↗</span>
              </a>
              <a className="button-outline" href={propertyForm} target="_blank" rel="noreferrer">
                Submit a property <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 hidden border-l border-t border-white/20 bg-[#071B33]/80 px-8 py-5 text-right md:block">
          <span className="eyebrow">Property Pathways</span>
          <p className="mt-1 text-xs text-white/65">International property information</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="content-width grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <div>
            <p className="eyebrow">A considered first step</p>
            <h2 className="serif mt-4 text-4xl leading-tight text-[#071B33] md:text-5xl">
              Property decisions begin with understanding.
            </h2>
          </div>
          <div className="md:pt-2">
            <p className="text-base leading-8 text-[#65717e]">
              Property Pathways is an international property information and enquiry platform
              connecting people with a clearer starting point across four markets. We help you
              orient yourself, share your enquiry and identify the questions to take to suitably
              qualified local professionals.
            </p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#071B33]">
              Learn about us <span className="text-[#C9A34A]" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F7F6F2]">
        <div className="content-width">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Explore our markets</p>
              <h2 className="serif mt-3 text-4xl text-[#071B33] md:text-5xl">A world of pathways</h2>
            </div>
            <Link href="/markets" className="text-xs font-bold uppercase tracking-[0.14em] text-[#071B33]">
              View all markets <span className="text-[#C9A34A]" aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((market) => (
              <MarketCard key={market.slug} {...market} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="content-width">
          <p className="eyebrow">Our services</p>
          <h2 className="serif mt-3 max-w-2xl text-4xl text-[#071B33] md:text-5xl">
            Practical information for every step.
          </h2>
          <div className="mt-10 grid gap-8 border-t border-[#e7e4dc] pt-8 md:grid-cols-3">
            {[
              ["01", "Buyer enquiries", "Share your interests through our registration form and tell us what information you are looking for."],
              ["02", "Property submissions", "Owners can submit property details for enquiry and consideration; submission does not guarantee publication or representation."],
              ["03", "Market guidance", "Explore introductory market information and questions to discuss with independent local professionals."],
            ].map(([number, title, copy]) => (
              <article key={number} className="border-b border-[#e7e4dc] pb-8 md:border-b-0">
                <span className="serif text-3xl text-[#C9A34A]">{number}</span>
                <h3 className="mt-4 text-lg font-semibold text-[#071B33]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#65717e]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071B33] px-5 py-16 text-white md:px-8 md:py-20">
        <div className="mx-auto flex w-full max-w-[76rem] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Your next step</p>
            <h2 className="serif mt-3 text-4xl md:text-5xl">Start a conversation.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">
              Tell us what you are looking for or send a general enquiry. We will help direct you
              to the right information available through this platform.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link href="/contact" className="button-primary">Contact Property Pathways</Link>
            <a href="mailto:propertypathwaysglobal@gmail.com" className="button-outline">Email us</a>
          </div>
        </div>
      </section>
    </>
  );
}
