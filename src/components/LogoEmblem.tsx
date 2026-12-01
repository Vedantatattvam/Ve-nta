import React, { useState } from "react";
import logoPng from "../assets/logo.png";

interface LogoEmblemProps {
  className?: string;
  size?: number;
  alt?: string;
}

const FALLBACK_SOURCES = [logoPng, "/logo.png", "/logo.svg"] as const;

export default function LogoEmblem({
  className = "w-20 h-20",
  size,
  alt = "vedāntatattvaṁ Sacred Logo"
}: LogoEmblemProps) {
  const [sourceIndex, setSourceIndex] = useState(0);

  if (sourceIndex >= FALLBACK_SOURCES.length) {
    return (
      <svg
        viewBox="0 0 120 100"
        role="img"
        aria-label={alt}
        className={`select-none inline-block shrink-0 ${className}`}
        style={size ? { width: size, height: size } : undefined}
      >
        <g fill="none" stroke="#C59B27" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 10 C45 28, 45 50, 60 66 C75 50, 75 28, 60 10 Z" fill="#D2A04E" fillOpacity="0.2" />
          <path d="M32 22 C22 42, 34 62, 54 68" />
          <path d="M88 22 C98 42, 86 62, 66 68" />
          <path d="M12 50 C20 68, 38 74, 54 74" />
          <path d="M108 50 C100 68, 82 74, 66 74" />
          <path d="M14 86 Q37 76 60 88 Q83 76 106 86" />
        </g>
        <text
          x="60"
          y="58"
          textAnchor="middle"
          fill="#C59B27"
          fontSize="34"
          fontWeight="700"
          fontFamily="serif"
        >
          ॐ
        </text>
      </svg>
    );
  }

  return (
    <img
      src={FALLBACK_SOURCES[sourceIndex]}
      alt={alt}
      width={size ?? 452}
      height={size ?? 370}
      className={`object-contain select-none inline-block shrink-0 ${className}`}
      style={size ? { width: size, height: size } : undefined}
      decoding="async"
      onError={() => {
        setSourceIndex((prev) => prev + 1);
      }}
    />
  );
}
