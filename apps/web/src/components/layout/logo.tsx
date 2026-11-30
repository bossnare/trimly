"use client";

import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function LogoMark({ className }: { className?: string }) {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <div className={cn(!mounted && "animate-pulse", "bg-muted size-8 overflow-hidden rounded", className)}>
      {mounted && (
        <Image width={512} height={512} src="/icons/icon.svg" alt="logo-mark" className="size-full" />
      )}
    </div>
  );
}

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      aria-label="Trimly home"
      className={cn(
        "focus-visible:outline-ring inline-flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4",
        className,
      )}
    >
      <LogoMark />
      <span className="font-heading text-xl font-extrabold tracking-tight">Trimly</span>
    </Link>
  );
}
