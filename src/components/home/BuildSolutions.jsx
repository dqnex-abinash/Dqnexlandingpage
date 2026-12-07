import React from "react";
import { Link } from "react-router-dom";
import websiteIcon from "../../assets/Dqnex landing page images/Icon images/image 15.png";
import mobileIcon from "../../assets/Dqnex landing page images/Icon images/Transparent cyan phone line-art icon-1.png";
import platformIcon from "../../assets/Dqnex landing page images/Icon images/Hollow cyan browser window icon-2.png";

const solutionColumns = [
  {
    icon: websiteIcon,
    title: "Websites",
    desc: "Give customers a clear view of what you offer, with a straightforward site or an interactive experience.",
    cta: "Explore website concepts →",
    href: "/#product-previews",
  },
  {
    icon: mobileIcon,
    title: "Mobile apps",
    desc: "Help customers or staff check information, submit requests, or update a task when they are on the move.",
    cta: "Discuss a web application →",
    href: "/#enquiry",
  },
  {
    icon: platformIcon,
    title: "Web applications",
    desc: "Give your team a shared place to handle requests, track progress, and see what needs attention.",
    cta: "Discuss a web application →",
    href: "/#enquiry",
  },
];

const BuildSolutions = () => {
  return (
    <section
      id="solutions"
      className="relative w-full bg-[#060d1b] px-6 py-20 text-white sm:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[700px] text-center">
          <span className="section-eyebrow inline-block">
            Websites, applications &amp; apps
          </span>

          <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight text-white sm:text-[38px] md:text-[42px]">
            What do you need to build?
          </h2>

          <p className="mt-3.5 text-[16px] font-normal leading-[1.5] text-white/75 sm:text-[17px]">
            Make requests, handoffs, and progress easier for your team to
            follow.
          </p>
        </div>

        {/* 3-Column Divided Grid */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {solutionColumns.map((col) => (
            <div
              key={col.title}
              className="flex flex-col items-start px-2 py-8 md:px-10 md:py-4"
            >
              {/* Glowing Icon */}
              <div className="flex h-[74px] items-center">
                <img
                  src={col.icon}
                  alt={col.title}
                  className="h-[74px] w-[74px] object-contain drop-shadow-[0_0_20px_rgba(56,189,248,0.45)]"
                />
              </div>

              <h3 className="mt-7 text-[20px] font-semibold text-white">
                {col.title}
              </h3>

              <p className="mt-3 text-[14.5px] leading-[1.6] text-white/65">
                {col.desc}
              </p>

              <Link
                to={col.href}
                className="mt-6 inline-flex items-center text-[14px] font-semibold text-white transition-colors hover:text-[#78a6f7]"
              >
                {col.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildSolutions;
