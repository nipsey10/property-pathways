import Link from "next/link";

type MarketCardProps = {
  title: string;
  summary: string;
  image: string;
  slug: string;
};

export function MarketCard({ title, summary, image, slug }: MarketCardProps) {
  return (
    <Link
      href={`/markets#${slug}`}
      className="group block overflow-hidden border border-[#e7e4dc] bg-white"
    >
      <div
        role="img"
        aria-label={`${title} property and architecture`}
        className="market-image transition-transform duration-500 group-hover:scale-[1.03]"
        style={{ backgroundImage: `url("${image}")` }}
      />
      <div className="px-6 py-6">
        <span className="eyebrow">{title}</span>
        <p className="mt-3 text-sm leading-6 text-[#65717e]">{summary}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#071B33]">
          Explore market <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
