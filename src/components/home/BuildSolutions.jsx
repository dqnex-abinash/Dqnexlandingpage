import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import websiteIcon from "../../assets/Dqnex landing page images/Icon images/image 15.png";
import mobileIcon from "../../assets/Dqnex landing page images/Icon images/Transparent cyan phone line-art icon-1.png";
import platformIcon from "../../assets/Dqnex landing page images/Icon images/Hollow cyan browser window icon-2.png";

const solutionColumns = [
  {
    icon: websiteIcon,
    title: "Custom Websites",
    desc: "Fast, responsive, conversion-focused websites built to showcase your brand and make it easy for customers to connect.",
    cta: "Explore Websites",
    href: "/services/engineering",
  },
  {
    icon: mobileIcon,
    title: "Web & Mobile Applications",
    desc: "Scalable portals, dashboards, and mobile apps designed around real workflows for your customers and internal teams.",
    cta: "Explore Applications",
    href: "/services/advisory",
  },
  {
    icon: platformIcon,
    title: "DQNeX Platforms",
    desc: "Purpose-built enterprise software for manufacturing ERP and automated verification—ready to deploy and customize.",
    cta: "Explore Platforms",
    href: "/platforms/erpnex",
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
        <div className="mt-16 grid grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {solutionColumns.map((col) => (
            <div
              key={col.title}
              className="flex flex-col items-start px-2 py-8 md:px-10 md:py-4"
            >
              {/* Glowing Icon */}
              <div className="flex h-14 items-center">
                <img
                  src={col.icon}
                  alt={col.title}
                  className="h-14 w-14 object-contain drop-shadow-[0_0_18px_rgba(56,189,248,0.4)]"
                />
              </div>

              <h3 className="mt-7 text-[20px] font-semibold text-white">
                {col.title}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.6] text-white/70">
                {col.desc}
              </p>

              <Link
                to={col.href}
                className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#78a6f7] transition-colors hover:text-white"
              >
                <span>{col.cta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildSolutions;
