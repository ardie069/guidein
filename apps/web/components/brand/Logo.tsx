"use client";

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

type Props = {
  variant?: "full" | "icon";
  collapsed?: boolean;
  className?: string;
  withLink?: boolean;
};

export default function Logo({
  variant = "full",
  collapsed = false,
  className,
  withLink = true,
}: Props) {
  const showIconOnly = variant === "icon" || collapsed;

  const LogoContent = (
    <div className={clsx("flex items-center", className)}>
      {showIconOnly ? (
        <Image
          src="/og-image.png"
          alt="GUIDEin Icon"
          width={48}
          height={48}
          className="h-10 w-10 object-contain"
          priority
        />
      ) : (
        <Image
          src="/logo-guidein.PNG"
          alt="GUIDEin"
          width={1515}
          height={680}
          className="h-10 w-auto object-contain"
          priority
        />
      )}
    </div>
  );

  if (withLink) {
    return <Link href="/">{LogoContent}</Link>;
  }

  return LogoContent;
}
