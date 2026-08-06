import React from "react";

export function LaraLogo({ className = "", showText = true }: { className?: string; showText?: boolean }) {
  if (!showText) {
    return (
      <svg
        className={`h-[1em] w-[1em] shrink-0 ${className}`}
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lara-icon-only-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5ce1e6" />
            <stop offset="100%" stopColor="#0073e6" />
          </linearGradient>
          <mask id="lara-icon-only-mask">
            <rect x="5" y="5" width="40" height="40" rx="10" fill="white" />
            <line x1="21" y1="5" x2="21" y2="45" stroke="black" strokeWidth="2.5" />
            <line x1="21" y1="25" x2="45" y2="25" stroke="black" strokeWidth="2.5" />
            <line x1="12" y1="17" x2="21" y2="17" stroke="black" strokeWidth="2.5" />
            <line x1="12" y1="33" x2="21" y2="33" stroke="black" strokeWidth="2.5" />
            <circle cx="12" cy="17" r="2" fill="white" stroke="black" strokeWidth="2.5" />
            <circle cx="12" cy="33" r="2" fill="white" stroke="black" strokeWidth="2.5" />
          </mask>
        </defs>
        <rect x="5" y="5" width="40" height="40" rx="10" fill="url(#lara-icon-only-grad)" mask="url(#lara-icon-only-mask)" />
      </svg>
    );
  }

  return (
    <svg
      className={`h-[1.15em] w-auto shrink-0 ${className}`}
      viewBox="0 0 196 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="lara-icon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5ce1e6" />
          <stop offset="100%" stopColor="#0073e6" />
        </linearGradient>
        <linearGradient id="lara-text-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5ce1e6" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
        <mask id="lara-icon-mask">
          <rect x="5" y="5" width="40" height="40" rx="10" fill="white" />
          <line x1="21" y1="5" x2="21" y2="45" stroke="black" strokeWidth="2.5" />
          <line x1="21" y1="25" x2="45" y2="25" stroke="black" strokeWidth="2.5" />
          <line x1="12" y1="17" x2="21" y2="17" stroke="black" strokeWidth="2.5" />
          <line x1="12" y1="33" x2="21" y2="33" stroke="black" strokeWidth="2.5" />
          <circle cx="12" cy="17" r="2" fill="white" stroke="black" strokeWidth="2.5" />
          <circle cx="12" cy="33" r="2" fill="white" stroke="black" strokeWidth="2.5" />
        </mask>
      </defs>
      
      {/* Icon */}
      <rect x="5" y="5" width="40" height="40" rx="10" fill="url(#lara-icon-grad)" mask="url(#lara-icon-mask)" />
      
      {/* Divider */}
      <line x1="56" y1="10" x2="56" y2="40" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      
      {/* LARA Text */}
      <path d="M 68,12 L 68,34 L 88,34" stroke="url(#lara-text-grad)" strokeWidth="3" strokeLinecap="butt" strokeLinejoin="miter" />
      <path d="M 96,34 L 110,12 L 124,34 M 101.5,27.5 L 118.5,27.5" stroke="url(#lara-text-grad)" strokeWidth="3" strokeLinecap="butt" strokeLinejoin="miter" />
      <path d="M 132,34 L 132,12 L 144,12 C 148.5,12 152,15.5 152,20 C 152,24.5 148.5,28 144,28 L 132,28 M 142,28 L 152,34" stroke="url(#lara-text-grad)" strokeWidth="3" strokeLinecap="butt" strokeLinejoin="miter" />
      <path d="M 160,34 L 174,12 L 188,34 M 165.5,27.5 L 182.5,27.5" stroke="url(#lara-text-grad)" strokeWidth="3" strokeLinecap="butt" strokeLinejoin="miter" />
      
      {/* TECH CONSULTING Text */}
      <text
        x="68"
        y="43"
        fill="currentColor"
        fontSize="5.2"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="500"
        letterSpacing="0.25em"
        textLength="120"
        lengthAdjust="spacing"
      >
        TECH CONSULTING
      </text>
    </svg>
  );
}

export const BuildrLogo = LaraLogo;
