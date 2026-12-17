import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Property Pathways, an international property information and enquiry platform.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">About Property Pathways</p>
          <h1 className="serif">A clearer route through property.</h1>
          <p>
            We make it easier to begin exploring property across borders—with useful information,
            thoughtful enquiries and a better understanding of the process.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="content-width grid gap-10 md:grid-cols-2 md:gap-20">
          <div>
            <p className="eyebrow">Our purpose</p>
            <h2 className="serif mt-4 text-4xl leading-tight text-[#071B33]">
              Know the market. Understand the process.
            </h2>
          </div>
          <div className="space-y-5 text-sm leading-8 text-[#65717e]">
            <p>
              Property Pathways is an international property information and enquiry platform
              focused on the United States, United Kingdom, Dubai and Africa. The aim is to give
              people an approachable place to start asking questions and learn what to consider.
            </p>
            <p>
              Property rules, processes and professional requirements vary by location. This
              website provides general information only and does not provide legal, financial or
              investment advice.
            </p>
            <p>
              We do not claim to be licensed or authorised in any country. Nothing on this website
              should be understood as a promise of agency representation, negotiation or brokerage
              services. Please consult qualified, appropriately authorised local professionals for
              advice and services in your location.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#F7F6F2] px-5 py-16 md:px-8">
        <div className="content-width grid gap-8 md:grid-cols-3">
          {[
            ["Explore", "Get an introduction to the markets and processes you may encounter."],
            ["Enquire", "Share what you are looking for or submit property details for consideration."],
            ["Verify", "Use qualified local professionals to verify information and guide regulated decisions."],
          ].map(([title, copy]) => (
            <article key={title} className="border-t border-[#C9A34A] pt-5">
              <h2 className="serif text-2xl text-[#071B33]">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#65717e]">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad text-center">
        <p className="eyebrow">Take your first step</p>
        <h2 className="serif mt-3 text-4xl text-[#071B33]">Your enquiry starts here.</h2>
        <Link href="/contact" className="button-primary mt-7">Get in touch</Link>
      </section>
    </>
  );
}
