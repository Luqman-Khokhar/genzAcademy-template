import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface BrandProps {
  href?: string;
  subtitle?: string;
  className?: string;
  logoClassName?: string;
}

export function Brand({ href = "/", subtitle = "Academy", className, logoClassName }: BrandProps) {
  return (
    <Link href={href} className={cn("group flex items-center gap-3 text-brand no-underline hover:text-brand", className)}>
      <Image
        src="/brand/logo.png"
        alt="GenZ Academy logo"
        width={52}
        height={52}
        priority
        className={cn(
          "site-logo size-13 object-contain transition-transform duration-400 ease-out-soft group-hover:scale-108 group-hover:-rotate-8",
          logoClassName,
        )}
      />
      <span className="flex flex-col leading-tight">
        <span className="text-17 font-extrabold">GenZ</span>
        <span className="text-13 text-muted">{subtitle}</span>
      </span>
    </Link>
  );
}
