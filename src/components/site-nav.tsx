import Link from "next/link";

const links = [
  ["Weekly summary", "/#week"],
  ["Progress", "/#progress"],
  ["Six stars", "/#stars"],
  ["Races", "/#races"],
  ["Training log", "/#log"],
  ["How it's built", "/how-its-built"],
];

export function SiteNav() {
  return (
    <nav aria-label="Sections" className="wrap flex flex-wrap items-center gap-x-4 py-2.5 sm:gap-x-5">
      <Link href="/" className="mr-auto font-display text-2xl font-bold max-sm:basis-full">
        Project BQ
      </Link>
      {links.map(([label, href]) => (
        <Link key={href} href={href} className="flex min-h-11 items-center font-medium hover:underline max-sm:text-base">
          {label}
        </Link>
      ))}
    </nav>
  );
}
