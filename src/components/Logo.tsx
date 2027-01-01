import React from "react";
import Image from "next/image";

interface LogoProps {
  inverted?: boolean;
  variant?: "horizontal" | "stacked" | "mark";
  animated?: boolean;
  className?: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const PG_TRACE_PATHS = [
  // Outer P frame -> right bar -> mid diagonal -> left stem
  {
    d: "M 23 395 L 23 126 L 199 25 L 281 72 L 281 226 L 84 340 L 84 432",
    delayClass: "",
  },
  // Upper diagonal spine -> upper-right hook
  {
    d: "M 23 300 L 342 116 L 374 135 L 374 175 L 332 199",
    delayClass: "pg-logo-delay-1",
  },
  // Outer G circuit -> inner top arm
  {
    d: "M 144 305 L 144 461 L 199 493 L 374 392 L 374 250 L 214 342",
    delayClass: "pg-logo-delay-2",
  },
  // Inner G hook + inner P arch
  {
    d: "M 144 393 L 199 425 L 314 359 L 314 316",
    delayClass: "pg-logo-delay-3",
  },
] as const;

export function Logo({
  inverted = false,
  variant = "horizontal",
  animated = false,
  className = "",
}: LogoProps) {
  const suffix = inverted ? "-white" : "";
  const markSrc = `${basePath}/brand/pacegro-mark${suffix}.png`;

  const markElement = (
    <span className="relative inline-block h-[30px] w-auto shrink-0">
      <Image
        src={markSrc}
        alt={variant === "mark" ? "PACEGRO" : ""}
        aria-hidden={variant === "mark" ? undefined : "true"}
        width={398}
        height={519}
        unoptimized
        priority
        className={
          variant === "mark"
            ? `h-8 w-auto object-contain select-none ${className}`
            : "h-[30px] w-auto shrink-0 object-contain"
        }
      />
      {animated && !inverted && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            WebkitMaskImage: `url(${markSrc})`,
            maskImage: `url(${markSrc})`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        >
          <svg
            viewBox="0 0 398 519"
            className="h-full w-full"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            {PG_TRACE_PATHS.map((segment, idx) => (
              <g key={idx}>
                <path
                  d={segment.d}
                  pathLength={100}
                  stroke="#047857"
                  strokeWidth={34}
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  className={`pg-logo-pulse ${segment.delayClass}`}
                />
                <path
                  d={segment.d}
                  pathLength={100}
                  stroke="#34D399"
                  strokeWidth={24}
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  className={`pg-logo-core ${segment.delayClass}`}
                />
              </g>
            ))}
          </svg>
        </span>
      )}
    </span>
  );

  if (variant === "mark") {
    return markElement;
  }

  if (variant === "stacked") {
    return (
      <Image
        src={`${basePath}/brand/pacegro-lockup${suffix}.png`}
        alt="PACEGRO"
        width={780}
        height={698}
        unoptimized
        className={`h-24 w-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {markElement}
      <Image
        src={`${basePath}/brand/pacegro-wordmark${suffix}.png`}
        alt="PACEGRO"
        width={760}
        height={120}
        unoptimized
        priority
        className="h-[15px] w-auto shrink-0 object-contain"
      />
    </span>
  );
}
