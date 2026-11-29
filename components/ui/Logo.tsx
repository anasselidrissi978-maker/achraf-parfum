import Image from "next/image";
import Link from "next/link";
import { cx } from "@/lib/utils";

/** Vector artwork traced from the approved Achraf Parfum logo. */
export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string | null;
}) {
  const artwork = (
    <Image
      src="/brand/achraf-parfum-header.svg"
      alt=""
      width={922}
      height={527}
      unoptimized
      className={cx("block", className)}
    />
  );

  if (!href) return artwork;
  return (
    <Link href={href} aria-label="Achraf Parfum — accueil" className="inline-block">
      {artwork}
    </Link>
  );
}

/** The approved crown, used for decorative marks around the site. */
export function Crown({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/achraf-parfum-crown.svg"
      alt=""
      width={454}
      height={226}
      unoptimized
      className={cx("w-auto", className ?? "h-4")}
    />
  );
}
