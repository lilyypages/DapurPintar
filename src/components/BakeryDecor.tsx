import React from "react";

/** Scalloped cocoa lace trim (from Pink & Brown Illustrated Bakery Shop) */
export function ScallopTrim({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-3.5 text-[#7A503E]"
        preserveAspectRatio="none"
        viewBox="0 0 1200 24"
        fill="currentColor"
      >
        <path d="M0,0 H1200 V8 C1185,22 1155,22 1140,8 C1125,22 1095,22 1080,8 C1065,22 1035,22 1020,8 C1005,22 975,22 960,8 C945,22 915,22 900,8 C885,22 855,22 840,8 C825,22 795,22 780,8 C765,22 735,22 720,8 C705,22 675,22 660,8 C645,22 615,22 600,8 C585,22 555,22 540,8 C525,22 495,22 480,8 C465,22 435,22 420,8 C405,22 375,22 360,8 C345,22 315,22 300,8 C285,22 255,22 240,8 C225,22 195,22 180,8 C165,22 135,22 120,8 C105,22 75,22 60,8 C45,22 15,22 0,8 Z" />
      </svg>
    </div>
  );
}

/** Playful 4-point bakery sparkle doodle (from Pink Red & Brown Playful Bakery) */
export function SparkleDoodle({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15 2C15.8 10.2 17.8 12.2 26 13C17.8 13.8 15.8 15.8 15 24C14.2 15.8 12.2 13.8 4 13C12.2 12.2 14.2 10.2 15 2Z"
        fill="#A45250"
      />
      <path
        d="M27.5 19C27.9 22.8 29 23.9 33 24.3C29 24.7 27.9 25.8 27.5 29.6C27.1 25.8 26 24.7 22 24.3C26 23.9 27.1 22.8 27.5 19Z"
        fill="#4A2B24"
      />
    </svg>
  );
}

/** Cozy hand-drawn chef hat emblem (matching Borcelle Bakery line-art chef hat) */
export function ChefHatDoodle({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 24V29C11 30.7 15 32 20 32C25 32 29 30.7 29 29V24" />
      <path d="M11 24C6.8 23.5 4 20.5 4 16.5C4 12.8 7 10 10.8 10.3C12.1 6.5 15.7 4 20 4C24.3 4 27.9 6.5 29.2 10.3C33 10 36 12.8 36 16.5C36 20.5 33.2 23.5 29 24" />
      <path d="M11 24C14.5 25.2 25.5 25.2 29 24" />
      <path d="M16 14.5V19.5" opacity="0.6" />
      <path d="M24 14.5V19.5" opacity="0.6" />
    </svg>
  );
}

/** Curvy ribbon/squiggly doodle (from Red & Beige Modern Bakery) */
export function SquiggleDoodle({ className = "w-10 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 22C11 26 17 16 14 11C11 6 5 12 9 18C14 25 27 25 32 16C36 9 30 5 27 10C24 15 30 24 41 22C50 20 55 12 60 14" />
    </svg>
  );
}
