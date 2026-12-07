import React from "react";
import aboutImg1 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 8.png";
import aboutImg2 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 9.png";
import aboutImg3 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 11.png";
import aboutImg4 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 12.png";
import aboutImg5 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 13.png";
import aboutImg6 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 15.png";

const floatingSlots = [
  {
    id: 1,
    src: aboutImg1,
    alt: "Bengaluru architecture",
    pos: "left-[-2%] bottom-[2%] -rotate-12",
    size: "h-[160px] w-[190px]",
  },
  {
    id: 2,
    src: aboutImg2,
    alt: "Wireframing and planning",
    pos: "left-[11%] top-[24%] -rotate-12",
    size: "h-[175px] w-[200px]",
  },
  {
    id: 3,
    src: aboutImg3,
    alt: "Mobile application preview",
    pos: "left-[33%] top-[5%] -rotate-6",
    size: "h-[175px] w-[155px]",
  },
  {
    id: 4,
    src: aboutImg4,
    alt: "Website design preview",
    pos: "right-[30%] top-[10%] rotate-12",
    size: "h-[170px] w-[195px]",
  },
  {
    id: 5,
    src: aboutImg5,
    alt: "CORRNeX platform dashboard",
    pos: "right-[9%] top-[26%] rotate-[18deg]",
    size: "h-[175px] w-[180px]",
  },
  {
    id: 6,
    src: aboutImg6,
    alt: "Workflow request tracker",
    pos: "right-[-2%] bottom-[0%] -rotate-12",
    size: "h-[155px] w-[185px]",
  },
];

const AboutCollage = () => {
  return (
    <section
      id="about-summary"
      className="relative flex min-h-[430px] w-full items-center justify-center overflow-hidden bg-[#060d1b] px-6 py-28 text-white sm:px-10 lg:min-h-[480px]"
    >
      {/* Background Tilted Image Arc */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
        {floatingSlots.map((slot) => (
          <div
            key={slot.id}
            className={`hidden md:block absolute overflow-hidden rounded-xl border border-white/10 bg-[#10203d] opacity-45 shadow-2xl ${slot.pos} ${slot.size}`}
          >
            <img
              src={slot.src}
              alt={slot.alt}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Centered Statement */}
      <div className="relative z-10 mx-auto max-w-[820px] text-center">
        <span className="section-eyebrow inline-block">
          About Us
        </span>

        <p className="mt-4 text-[22px] font-normal leading-[1.38] tracking-[-0.01em] text-white sm:text-[28px] md:text-[32px] lg:text-[35px]">
          DQNeX is a Bengaluru based technology consulting and development
          company.{" "}
          <span className="text-[#4a74e6]">
            We build websites, web applications, and mobile apps for businesses
          </span>
          , and develop platforms like CORRNeX for corrugated packaging
          operations.
        </p>
      </div>
    </section>
  );
};

export default AboutCollage;
