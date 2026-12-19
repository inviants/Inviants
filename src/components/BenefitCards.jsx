
import React from "react";

const benefits = [
  {
    id: 1,
    name: "HANGERAGE",
    image: "/images/hangerage.jpg",
  },
  {
    id: 2,
    name: "ADRI BROADBAND",
    image: "/images/adri.avif",
  },
  {
    id: 3,
    name: "SHOPSINDHU",
    image: "/images/shopsindhu.png",
  },
  {
    id: 4,
    name: "WIDWORK",
    image: "/images/Widwork1.png",
  },
];

const BenefitCard = ({ item }) => (
  <article
    className="
      group
      w-[180px]
      shrink-0
      overflow-hidden
      border border-white/15
      bg-[#151616]
      transition-all duration-300
      hover:border-[#F0440A]
      sm:w-[220px]
      md:w-[250px]
      lg:w-[280px]
    "
  >
    {/* IMAGE */}
    <div
      className="
        flex
        h-[110px]
        w-full
        items-center
        justify-center
        overflow-hidden
        bg-white
        p-3
        sm:h-[130px]
        md:h-[155px]
        lg:h-[175px]
      "
    >
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="
          h-full
          w-full
          object-contain
          transition-transform
          duration-500
          group-hover:scale-105
        "
      />
    </div>

    {/* NAME */}
    <div
      className="
        flex
        min-h-[50px]
        items-center
        justify-between
        gap-2
        px-3
        py-3
        sm:px-4
      "
    >
      <h3
        className="
          min-w-0
          text-[10px]
          font-medium
          tracking-wide
          text-[#F1EFE5]
          sm:text-xs
          md:text-sm
        "
      >
        {item.name}
      </h3>

      <span className="flex shrink-0 items-center gap-1">
        <span className="h-1.5 w-1.5 bg-[#F0440A]" />
        <span className="h-1.5 w-1.5 bg-[#F0440A]" />
      </span>
    </div>
  </article>
);

export default function BenefitCards() {
  const repeatedBenefits = [...benefits, ...benefits];

  return (
    <div className="group w-full overflow-hidden">

      <div
        className="
          flex
          w-max
          gap-3
          sm:gap-4
          md:gap-5
          group-hover:[animation-play-state:paused]
        "
        style={{
          animation: "benefit-marquee 25s linear infinite",
        }}
      >
        {repeatedBenefits.map((item, index) => (
          <BenefitCard
            key={`${item.id}-${index}`}
            item={item}
          />
        ))}
      </div>

      <style>{`
        @keyframes benefit-marquee {
          from {
            transform: translateX(-50%);
          }

          to {
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .group > div {
            animation: none !important;
          }
        }
      `}</style>

    </div>
  );
}
