import React from "react";

// Your provided array of logos
const logos = [
  { src: "/logos/plsp.png", alt: "PLSP Trust" },
  { src: "/logos/holidays.png", alt: "Holidays Seychelles" },
  { src: "/logos/sixthsense.png", alt: "Sixth Sense" },
  { src: "/logos/Delisted.png", alt: "Delisted Stocks" },
  { src: "/logos/nuwud.png", alt: "NUWUD" },
  { src: "/logos/rahat.jpg", alt: "Rahat Trusts" },
];

const LogoScroller = () => {
  return (
    <section className="w-full py-16">
      <div
        className="relative w-full max-w-6xl mx-auto overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, white 20%, white 80%, transparent)",
        }}
      >
        <div className="flex animate-scroll">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex items-center justify-center mx-2 group"
              style={{ width: "220px" }}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-20 w-auto object-contain filter grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoScroller;