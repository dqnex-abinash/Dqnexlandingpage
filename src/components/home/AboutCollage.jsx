import React from "react";
import aboutImg8 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 8.png";
import aboutImg9 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 9.png";
import aboutImg11 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 11.png";
import aboutImg12 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 12.png";
import aboutImg13 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 13.png";
import aboutImg15 from "../../assets/Dqnex landing page images/About dqnex/Rectangle 15.png";

const floatingSlots = [
  {
    id: 1,
    src: aboutImg9,
    alt: "Wireframing and planning",
    pos: "left-[-2%] bottom-[2%] -rotate-12",
    size: "h-[160px] w-[190px]",
    flip: false,
  },
  {
    id: 2,
    src: aboutImg8,
    alt: "Bengaluru architecture",
    pos: "left-[11%] top-[24%] -rotate-12",
    size: "h-[175px] w-[200px]",
    flip: false,
  },
  {
    id: 3,
    src: aboutImg11,
    alt: "Mobile application preview",
    pos: "left-[33%] top-[5%] -rotate-6",
    size: "h-[175px] w-[155px]",
    flip: false,
  },
  {
    id: 4,
    src: aboutImg15,
    alt: "Workflow request tracker",
    pos: "right-[30%] top-[10%] rotate-12",
    size: "h-[170px] w-[195px]",
    flip: true,
  },
  {
    id: 5,
    src: aboutImg12,
    alt: "Website design preview",
    pos: "right-[9%] top-[26%] rotate-[18deg]",
    size: "h-[175px] w-[180px]",
    flip: true,
  },
  {
    id: 6,
    src: aboutImg13,
    alt: "CORRNeX platform dashboard",
    pos: "right-[-2%] bottom-[0%] -rotate-12",
    size: "h-[155px] w-[185px]",
    flip: true,
  },
];

const AboutCollage = () => {
  return (
    <section
      id="about-summary"
      className="relative flex min-h-[450px] w-full items-center justify-center overflow-hidden bg-[#060d1b] px-6 pb-20 pt-32 text-white sm:px-10 lg:min-h-[500px] lg:pt-36"
    >
      {/* Background Tilted Image Arc */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
        {floatingSlots.map((slot) => (
          <div
            key={slot.id}
            className={`hidden md:block absolute overflow-hidden rounded-xl border border-white/10 bg-[#0b1b3a] opacity-35 shadow-2xl ${slot.pos} ${slot.size}`}
          >
            <img
              src={slot.src}
              alt={slot.alt}
              className={`h-full w-full object-cover ${
                slot.flip ? "-scale-x-100" : ""
              }`}
            />
            <div className="absolute inset-0 bg-[#1e40af]/25 mix-blend-multiply" />
          </div>
        ))}
      </div>

      {/* Centered Statement (4 lines on desktop) */}
      <div className="relative z-10 mx-auto mt-6 max-w-[1140px] text-center md:mt-10">
        <span className="section-eyebrow inline-block">
          About Us
        </span>

        <p className="mt-4 text-[21px] font-normal leading-[1.4] tracking-[-0.01em] text-white sm:text-[24px] md:text-[26px] lg:text-[27px] xl:text-[31px]">
          <span className="lg:whitespace-nowrap">
            DQNeX is a Bengaluru based technology consulting and
          </span>{" "}
          <br className="hidden lg:inline" />
          <span className="lg:whitespace-nowrap">
            development company.{" "}
            <span className="text-[#4a74e6]">
              We build websites, web applications, and
            </span>
          </span>{" "}
          <br className="hidden lg:inline" />
          <span className="lg:whitespace-nowrap">
            <span className="text-[#4a74e6]">mobile apps for businesses</span>,
            and develop platforms like CORRNeX for
          </span>{" "}
          <br className="hidden lg:inline" />
          <span className="lg:whitespace-nowrap">
            corrugated packaging operations.
          </span>
        </p>
      </div>
    </section>
  );
};

export default AboutCollage;
