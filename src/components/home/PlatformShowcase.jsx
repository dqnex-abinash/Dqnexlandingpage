import React from "react";
import { Link } from "react-router-dom";
import corrnexImg from "../../assets/Dqnex landing page images/DQnex_platform/Rectangle 2.png";
import verifynexImg from "../../assets/Dqnex landing page images/DQnex_platform/Rectangle 2-1.png";

const platformCards = [
  {
    name: "CORRNeX",
    desc: "Explore a workflow for managing orders, planning production, and tracking dispatch in corrugated packaging.",
    cta: "Explore CORRNeX →",
    href: "/platforms/erpnex",
    image: corrnexImg,
    imageAlt: "CORRNeX ERP Preview",
  },
  {
    name: "VerifyNeX",
    desc: "Explore a workflow for automated candidate background verification, live status tracking, and compliance management.",
    cta: "Explore VerifyNeX →",
    href: "/platforms/verifynex",
    image: verifynexImg,
    imageAlt: "VerifyNeX Background Verification Preview",
  },
];

const PlatformShowcase = () => {
  return (
    <section
      id="platform"
      className="relative w-full bg-[#060d1b] px-6 py-20 text-white sm:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[780px] text-center">
          <span className="section-eyebrow inline-block">
            DQNeX Platform
          </span>

          <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight text-white sm:text-[38px] md:text-[42px]">
            See where work stands and what needs attention
          </h2>

          <p className="mt-3.5 text-[16px] font-normal leading-[1.5] text-white/75 sm:text-[17px]">
            With CORRNeX, corrugated packaging manufacturers can track orders,
            plan production, and see what&apos;s ready to dispatch.
          </p>
        </div>

        {/* 2-Column Platform Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {platformCards.map((card) => (
            <div
              key={card.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#232b37] shadow-2xl transition-all duration-300 hover:border-blue-400/30"
            >
              {/* Top Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a1322]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Bottom Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <h3 className="text-[22px] font-semibold text-white sm:text-[24px]">
                    {card.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-white/70 sm:text-[16px]">
                    {card.desc}
                  </p>
                </div>

                <Link
                  to={card.href}
                  className="mt-8 inline-flex w-fit items-center text-[15px] font-medium text-white transition-colors hover:text-[#78a6f7]"
                >
                  {card.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformShowcase;
