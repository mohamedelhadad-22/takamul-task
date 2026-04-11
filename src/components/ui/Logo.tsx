"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center shrink-0", className)}>
      <Image
        src="/assets/logo.png"
        alt="IO TECH"
        width={60}
        height={50}
        className="object-contain"
        priority
      />
    </Link>
  );
}
