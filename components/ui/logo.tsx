import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Five Folds home"
      className={cn("flex items-center gap-1", className)}
    >
      <LogoIcon aria-hidden="true" />
    </Link>
  );
}

export function LogoIcon(
  props: Omit<React.ComponentProps<typeof Image>, "src" | "alt">
) {
  return (
    <Image src="/logo.webp" alt="" width={72} height={72} {...props} />
  );
}
