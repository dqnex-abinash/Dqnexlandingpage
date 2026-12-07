import React, { useState } from "react";
import { Link } from "react-router-dom";
import dentalImg from "../../assets/Dqnex landing page images/Banner animation images/Clinic Website UI UX Design.jpeg";
import jewelleryImg from "../../assets/Dqnex landing page images/Banner animation images/luxury typography design canva _ Indian Saree.jpeg";
import clothingImg from "../../assets/Dqnex landing page images/Banner animation images/Nraz - Visual First Landing Page Design.jpeg";
import hospitalityImg from "../../assets/Dqnex landing page images/Banner animation images/_ (1).jpeg";
import realEstateImg from "../../assets/Dqnex landing page images/Banner animation images/Web design.jpeg";

const previewItems = [
  {
    num: "01",
    title: "Dental clinic",
    cta: "Enquire about a dental website →",
    previewLabel: "Dental Clinic Concept Preview",
    image: dentalImg,
  },
  {
    num: "02",
    title: "Jewellery collection",
    cta: "Enquire about a jewellery website →",
    previewLabel: "Jewellery Collection Concept Preview",
    image: jewelleryImg,
  },
  {
    num: "03",
    title: "Clothing",
    cta: "Enquire about a clothing website →",
    previewLabel: "Clothing Store Concept Preview",
    image: clothingImg,
  },
  {
    num: "04",
    title: "Food & hospitality",
    cta: "Enquire about a hospitality website →",
    previewLabel: "Food & Hospitality Concept Preview",
    image: hospitalityImg,
  },
  {
    num: "05",
    title: "Real estate",
    cta: "Enquire about a real estate website →",
    previewLabel: "Real Estate Agency Concept Preview",
    image: realEstateImg,
  },
];

const ProductPreviews = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="product-previews"
      className="relative w-full bg-[#060d1b] px-6 py-20 text-white sm:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <span className="section-eyebrow inline-block">
            Demo products
          </span>

          <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight text-white sm:text-[38px] md:text-[42px]">
            See how it could work for your business.
          </h2>

          <p className="mt-3.5 text-[16px] font-normal leading-[1.5] text-white/75 sm:text-[17px]">
            Explore the Dental and Jewellery website concepts
          </p>
        </div>

        {/* Interactive 5-Panel Expanding Showcase (01 - 05) */}
        <div className="mt-12 flex flex-col gap-3 md:h-[490px] md:flex-row">
          {previewItems.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <div
                key={item.num}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-xl border transition-all duration-500 ease-out ${
                  isActive
                    ? "min-h-[390px] border-white/15 bg-[#282d35] md:min-h-0 md:flex-[5.4]"
                    : "min-h-[72px] border-white/10 bg-[#1a1f27] md:min-h-0 md:flex-[0.72]"
                }`}
              >
                {/* Collapsed View (Desktop vertical strip with dimmed preview / Mobile row) */}
                {!isActive && (
                  <>
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-35 transition-all duration-300 group-hover:scale-105 group-hover:opacity-50"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#151a22]/75 via-[#151a22]/45 to-[#0e1218]/90"
                    />
                    <div className="relative z-10 flex h-full w-full items-center justify-between px-5 py-4 md:flex-col md:items-center md:justify-between md:px-2 md:py-5">
                      <span className="text-[13px] font-medium text-white/85">
                        {item.num}
                      </span>
                      <span className="text-[15px] font-semibold text-white md:[writing-mode:vertical-rl] md:rotate-180">
                        {item.title}
                      </span>
                    </div>
                  </>
                )}

                {/* Expanded View */}
                {isActive && (
                  <div className="flex h-full w-full flex-col justify-between p-5 sm:p-6">
                    <span className="text-[13px] font-medium text-white/85">
                      {item.num}
                    </span>

                    {/* Tilted Preview Image */}
                    <div className="my-3 flex flex-1 items-center justify-center overflow-hidden">
                      <div
                        className="h-[220px] w-full overflow-hidden rounded-[6px] border border-white/10 bg-[#0b1322] shadow-[0_20px_45px_rgba(0,0,0,0.5)] sm:h-[260px] md:h-full"
                        style={{
                          transform: "perspective(1200px) rotateY(-3.5deg)",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.previewLabel}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>

                    {/* Bottom Title & Enquire Link */}
                    <div className="flex flex-col items-start gap-1">
                      <h3 className="text-[19px] font-semibold text-white sm:text-[20px]">
                        {item.title}
                      </h3>
                      <Link
                        to="/#enquiry"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[13.5px] font-normal text-white/75 transition-colors hover:text-white"
                      >
                        {item.cta}
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductPreviews;
