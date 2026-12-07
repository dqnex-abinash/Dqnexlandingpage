import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import contactPhoto from "../../assets/Dqnex landing page images/Contect us.png";

const BusinessEnquiryCTA = () => {
  return (
    <section
      id="enquiry"
      className="relative w-full bg-[#060d1b] px-6 py-16 text-white sm:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1526] shadow-2xl lg:grid-cols-12">
          {/* Left Copy & CTA */}
          <div className="flex flex-col items-start justify-center p-8 sm:p-12 lg:col-span-7 lg:p-14">
            <span className="section-eyebrow inline-block">
              Business enquiries
            </span>

            <h2 className="mt-3 max-w-[440px] text-[30px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[38px] md:text-[42px]">
              What would you like to make easier?
            </h2>

            <Link
              to="/contact#contact-form"
              className="group mt-8 inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#4779c6] px-7 text-[14px] font-medium text-white shadow-[0_8px_24px_rgba(71,121,198,0.35)] transition-all duration-300 hover:bg-[#5487d6]"
            >
              <span>Send an enquiry</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right Full-Height Image */}
          <div className="relative min-h-[260px] overflow-hidden border-t border-white/10 bg-[#0e1c33] lg:col-span-5 lg:min-h-[340px] lg:border-l lg:border-t-0">
            <img
              src={contactPhoto}
              alt="Team discussion at DQNeX"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessEnquiryCTA;
