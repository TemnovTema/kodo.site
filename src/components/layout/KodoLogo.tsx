import Image from "next/image";
import Link from "next/link";

/** Типографский знак KODO — лендинг и продуктовый сайдбар */
export function KodoLogoMark({
  className = "",
  href = "/",
  size = "default",
  priority = false,
}: {
  className?: string;
  href?: string;
  size?: "default" | "compact";
  /** Только для above-the-fold (лендинг). В сайдбаре не грузим wordmark с приоритетом. */
  priority?: boolean;
}) {
  const imgClass = size === "compact" ? "h-5 w-auto" : "h-6 w-auto";
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center bg-transparent ${className}`}
      aria-label={href === "/dashboard" ? "Kodo — главная" : "Kodo — на главную"}
    >
      <Image
        src="/kodo-wordmark.jpg"
        alt=""
        width={1024}
        height={248}
        className={`${imgClass} bg-transparent`}
        priority={priority}
        sizes={size === "compact" ? "120px" : "140px"}
      />
    </Link>
  );
}

export function KodoLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 font-semibold tracking-tight text-kodo-fg ${className}`}
    >
      <Image
        src="/kodo-logo.png"
        alt="Kodo"
        width={152}
        height={40}
        className="h-8 w-auto shrink-0 invert"
        sizes="120px"
      />
      <span className="kodo-meta font-semibold transition group-hover:text-kodo-fg/90">Kodo</span>
    </Link>
  );
}
