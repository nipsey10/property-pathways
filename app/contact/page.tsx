import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Property Pathways for international property information and general enquiries.",
};

const email = "propertypathwaysglobal@gmail.com";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Contact Property Pathways</p>
          <h1 className="serif">Let’s begin with your enquiry.</h1>
          <p>
            Get in touch with a question about our platform, international markets or how to
            submit an enquiry.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="content-width grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <p className="eyebrow">Email</p>
            <h2 className="serif mt-3 text-4xl text-[#071B33]">We’re listening.</h2>
            <p className="mt-4 text-sm leading-7 text-[#65717e]">
              Send your general enquiry by email. Please avoid including sensitive personal or
              financial information in your first message.
            </p>
            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Property Pathways enquiry")}`}
              className="mt-7 inline-flex break-all text-base font-semibold text-[#071B33] underline decoration-[#C9A34A] underline-offset-8"
            >
              {email}
            </a>
            <div>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent("Property Pathways enquiry")}`}
                className="button-primary mt-8"
              >
                Email Property Pathways <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="bg-[#F7F6F2] p-7 md:p-9">
            <p className="eyebrow">Choose an enquiry</p>
            <h2 className="serif mt-3 text-3xl text-[#071B33]">How can we direct you?</h2>
            <p className="mt-4 text-sm leading-7 text-[#65717e]">
              For a property search, use the buyer registration form. Property owners can submit
              property details for consideration using the property form.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                className="button-light"
                href="https://docs.google.com/forms/d/e/1FAIpQLSd9vZIUEO8GPKPBilvO-SHppmC_LYO7KlSZlxkJLU-Mruhb2A/viewform"
                target="_blank"
                rel="noreferrer"
              >
                Buyer registration <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button-light"
                href="https://docs.google.com/forms/d/e/1FAIpQLSdDJz3Vzmk18Y-IJkQw19IBYiXLzuM1Ty1ucqJ84NJlxNZB8A/viewform?usp=publish-editor"
                target="_blank"
                rel="noreferrer"
              >
                Submit a property <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-[#e7e4dc] bg-white px-5 py-10 md:px-8">
        <div className="content-width text-xs leading-6 text-[#65717e]">
          Property Pathways is an information and enquiry platform. We do not claim to be licensed
          or authorised in any market. Enquiries do not establish an agency relationship. Please
          consult appropriately qualified local professionals for regulated property, legal,
          financial or investment services.
        </div>
      </section>
    </>
  );
}
