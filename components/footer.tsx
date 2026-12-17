import Link from "next/link";

const email = "propertypathwaysglobal@gmail.com";

export function Footer() {
  return (
    <footer className="bg-[#071B33] px-5 py-12 text-white md:px-8">
      <div className="mx-auto grid w-full max-w-[76rem] gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="serif text-2xl tracking-wide text-white">
            PROPERTY PATHWAYS
          </Link>
          <p className="mt-3 text-xs uppercase tracking-[0.17em] text-[#E8D6A5]">
            Know the market. Understand the process.
          </p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
            An international property information and enquiry platform for the United States,
            United Kingdom, Dubai and Africa.
          </p>
        </div>
        <div>
          <h2 className="eyebrow">Explore</h2>
          <div className="mt-4 grid grid-cols-2 gap-y-3 text-sm text-white/75">
            <Link href="/about" className="hover:text-[#E8D6A5]">About</Link>
            <Link href="/markets" className="hover:text-[#E8D6A5]">Markets</Link>
            <Link href="/buying-property" className="hover:text-[#E8D6A5]">Buying property</Link>
            <Link href="/selling-property" className="hover:text-[#E8D6A5]">Submit a property</Link>
            <Link href="/contact" className="hover:text-[#E8D6A5]">Contact</Link>
          </div>
        </div>
        <div>
          <h2 className="eyebrow">Get in touch</h2>
          <a
            href={`mailto:${email}`}
            className="mt-4 inline-block break-all text-sm text-white/85 underline decoration-[#C9A34A] underline-offset-4 hover:text-[#E8D6A5]"
          >
            {email}
          </a>
          <p className="mt-4 text-xs leading-6 text-white/50">
            Property information is provided for general enquiry purposes and is not legal,
            financial or investment advice.
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex w-full max-w-[76rem] flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/45 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Property Pathways</span>
        <span>International property information and enquiries</span>
      </div>
    </footer>
  );
}
