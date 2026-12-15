"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

const label = {
  en: "( Partners In Crime )",
  fr: "( De Mèche )",
};

// Deck logos are white cutouts. The Usta Dönerci original has a white border,
// so multiply the monochrome track over the page to blend that border away.
const logos = [
  { name: "EFES", src: "/images/clients/efes.png", width: 120, height: 40 },
  { name: "TikTok Türkiye", src: "/images/clients/tiktok.png", width: 173, height: 46 },
  { name: "Amasya Et Ürünleri", src: "/images/clients/amasya.png", width: 99, height: 84 },
  { name: "Usta Dönerci", src: "/images/clients/usta-donerci.png", width: 134, height: 96, filter: "grayscale(1) contrast(2)" },
  { name: "Beylikdüzü Belediyesi", src: "/images/clients/beylikduzu.png", width: 87, height: 84 },
  { name: "hypers", src: "/images/clients/hypers.png", width: 158, height: 56 },
  { name: "PIN Drinks", src: "/images/clients/pin-drinks.png", width: 151, height: 70 },
  { name: "Roberto Bravo", src: "/images/clients/roberto-bravo.png", width: 169, height: 60 },
];

// One half of the marquee. The list is short, so it's repeated to stay wider
// than large screens; the track holds two halves and slides by -50%.
const half = [...logos, ...logos];

export default function ClientLogosSection() {
  const { lang } = useLanguage();
  return (
    <section
      id="logo-client"
      style={{
        backgroundColor: "#f5f0e9",
        padding: "80px 0",
        overflow: "hidden",
      }}
    >
      {/* Section header */}
      <div
        className="px-6 md:px-10 lg:px-14"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          marginBottom: "3rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <p
            style={{
              fontFamily: '"PP Supply Mono", monospace',
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              color: "#635e59",
              margin: 0,
            }}
          >
            {label[lang]}
          </p>
          {/* Down arrow */}
          <svg
            width="15"
            height="12"
            viewBox="0 0 15 12"
            fill="none"
            style={{ flexShrink: 0 }}
          >
            <path
              d="M 3.44 0.149 L 1.85 1.655 C 1.64 1.854 1.64 2.177 1.85 2.376 L 4.711 5.085 C 4.823 5.192 4.743 5.374 4.584 5.374 L 0.538 5.374 C 0.241 5.374 0 5.602 0 5.884 L 0 8.014 C 0 8.296 0.241 8.524 0.538 8.524 L 4.584 8.524 C 4.744 8.524 4.823 8.706 4.711 8.813 L 1.85 11.522 C 1.64 11.721 1.64 12.044 1.85 12.243 L 3.441 13.749 C 3.651 13.948 3.992 13.948 4.202 13.749 L 10.99 7.321 C 11.2 7.122 11.2 6.8 10.991 6.601 L 4.202 0.15 C 3.992 -0.05 3.65 -0.05 3.44 0.149 Z"
              transform="translate(1.579 -1.315) rotate(90 5.5 7)"
              fill="#635e59"
            />
          </svg>
        </div>
      </div>

      {/* Marquee ticker */}
      <div
        style={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
        }}
      >
        {/* Left fade mask — narrow on phones so it doesn't wash out the strip */}
        <div
          className="marquee-fade w-12 md:w-[200px]"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            background:
              "linear-gradient(to right, #f5f0e9 0%, transparent 100%)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        {/* Right fade mask — narrow on phones so it doesn't wash out the strip */}
        <div
          className="marquee-fade w-12 md:w-[200px]"
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            background:
              "linear-gradient(to left, #f5f0e9 0%, transparent 100%)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        {/* Scrolling track — spacing is a trailing margin rather than flex
            gap so each half is exactly one period and the loop doesn't jump.
            Logos render at 75% on phones. */}
        <div
          className="marquee-track [--logo-scale:0.75] md:[--logo-scale:1]"
          style={{
            display: "flex",
            alignItems: "center",
            width: "max-content",
            animation: "marquee-scroll 66s linear infinite",
            mixBlendMode: "multiply",
          }}
        >
          {[0, 1].map((copy) =>
            half.map((logo, i) => (
              <div
                key={`${copy}-${i}`}
                aria-hidden={copy === 1 || i >= logos.length || undefined}
                className="mr-14 md:mr-[150px]"
                style={{
                  position: "relative",
                  width: `calc(${logo.width}px * var(--logo-scale))`,
                  height: `calc(${logo.height}px * var(--logo-scale))`,
                  flexShrink: 0,
                  filter: logo.filter ?? "brightness(0)",
                }}
              >
                <Image
                  src={logo.src}
                  alt={copy === 0 && i < logos.length ? logo.name : ""}
                  fill
                  style={{ objectFit: "contain" }}
                  sizes={`${logo.width}px`}
                />
              </div>
            ))
          )}
        </div>
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
