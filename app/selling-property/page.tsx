import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit a Property",
  description:
    "Submit property information for enquiry and consideration by Property Pathways.",
};

const propertyForm =
  "https://docs.google.com/forms/d/e/1FAIpQLSdDJz3Vzmk18Y-IJkQw19IBYiXLzuM1Ty1ucqJ84NJlxNZB8A/viewform?usp=publish-editor";

export default function SellingPropertyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">For property owners</p>
          <h1 className="serif">Share your property details.</h1>
          <p>
            Submit information about a property for enquiry and consideration. Our submission
            form is a first step for sharing details—not a listing, marketing or representation
            agreement.
          </p>
          <a className="button-primary mt-7" href={propertyForm} target="_blank" rel="noreferrer">
            Submit a property <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <section className="section-pad">
        <div className="content-width grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <p className="eyebrow">Before you submit</p>
            <h2 className="serif mt-3 text-4xl leading-tight text-[#071B33]">
              Please keep these points in mind.
            </h2>
          </div>
          <div className="space-y-5">
            {[
              "Only provide information you are entitled to share, and ensure the details are accurate to the best of your knowledge.",
              "Submitting property details does not guarantee that the property will be reviewed, published, promoted or matched with an enquiry.",
              "A submission does not create an agency relationship or authorise Property Pathways to advertise, negotiate or represent you.",
              "Property services and authorisation requirements vary. Seek suitably qualified local advice where needed.",
            ].map((text, index) => (
              <div key={text} className="flex gap-4 border-b border-[#e7e4dc] pb-5">
                <span className="serif text-2xl text-[#C9A34A]">0{index + 1}</span>
                <p className="pt-1 text-sm leading-7 text-[#65717e]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#F7F6F2] px-5 py-16 text-center">
        <p className="eyebrow">Property owner enquiry</p>
        <h2 className="serif mt-3 text-4xl text-[#071B33]">Share your property details.</h2>
        <a className="button-primary mt-7" href={propertyForm} target="_blank" rel="noreferrer">
          Open property submission <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}
