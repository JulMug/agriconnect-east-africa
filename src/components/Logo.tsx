import Image from "next/image";
import Link from "next/link";

// The logo has dark-green lettering, so it sits on a white badge to stay readable in dark mode.
export function Logo({ locale, size = 56 }: { locale: string; size?: number }) {
  return (
    <Link href={`/${locale}`} aria-label="AgriConnect East Africa" className="flex items-center gap-2">
      <span className="rounded-xl bg-white p-1 ring-1 ring-line">
        <Image src="/logo.png" alt="AgriConnect" width={size} height={size} priority />
      </span>
      <span className="hidden font-display text-sm font-semibold leading-tight text-fg sm:block">East<br />Africa</span>
    </Link>
  );
}
