import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import step1Icon from "../../assets/Dqnex landing page images/Icon images/image 2.png";
import step2Icon from "../../assets/Dqnex landing page images/Icon images/image 24.png";
import step3Icon from "../../assets/Dqnex landing page images/Icon images/image 25.png";
import consultantPhoto from "../../assets/Dqnex landing page images/Contect us.png";

const steps = [
  {
    num: "STEP 1",
    icon: step1Icon,
    title: "Share what you need",
    desc: "Tell us about your business, who the solution is for, and what you want to improve.",
  },
  {
    num: "STEP 2",
    icon: step2Icon,
    title: "Discuss your requirements",
    desc: "Talk through the current website or workflow, what needs to change, and which option could fit.",
  },
  {
    num: "STEP 3",
    icon: step3Icon,
    title: "Decide how to proceed",
    desc: "Bring your questions about a platform or discuss what a custom project would need to cover.",
  },
];

const HowItWorks = () => {
  const navigate = useNavigate();
  const stepsRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [businessName, setBusinessName] = useState("");
  const [improvement, setImprovement] = useState("");

  useEffect(() => {
    const updateProgress = () => {
      const el = stepsRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.82;
      const end = vh * 0.34;
      const totalTravel = Math.max(1, start - end + rect.height);
      const raw = (start - rect.top) / totalTravel;
      setScrollProgress(Math.max(0, Math.min(1, raw)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const handleQuickEnquiry = (e) => {
    e.preventDefault();
    navigate("/contact#contact-form", {
      state: { businessName, improvement },
    });
  };

  return (
    <section
      id="how-it-works"
      className="relative w-full bg-[#060d1b] px-6 py-12 text-white sm:px-10 lg:py-16"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <span className="section-eyebrow inline-block">
            How it works
          </span>

          <h2 className="mt-2 text-[28px] font-semibold leading-tight tracking-tight text-white sm:text-[36px] md:text-[40px]">
            From enquiry to a clear next step
          </h2>
        </div>

        {/* 2-Column Content */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Consultant Photo + Floating White Project Enquiry Card */}
          <div className="relative mx-auto w-full max-w-[440px] pb-4 lg:col-span-5 lg:mx-0 lg:pb-0">
            <div className="h-[230px] w-full max-w-[330px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d192e] shadow-2xl sm:h-[260px]">
              <img
                src={consultantPhoto}
                alt="DQNeX team discussing client project requirements"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Overlapping White Project Enquiry Card */}
            <form
              onSubmit={handleQuickEnquiry}
              className="relative -mt-20 ml-auto w-[88%] max-w-[290px] rounded-2xl bg-white p-4 text-slate-900 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-5"
            >
              <div className="flex items-center gap-2.5 border-l-2 border-[#3168e0] pl-2.5">
                <h3 className="text-[15px] font-bold text-slate-900">
                  Project enquiry
                </h3>
              </div>

              <div className="mt-3 space-y-2.5">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                    Business name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Your company"
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-[12px] text-slate-800 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-600">
                    What would you like to improve?
                  </label>
                  <textarea
                    rows={2}
                    value={improvement}
                    onChange={(e) => setImprovement(e.target.value)}
                    placeholder="Website, app, or platform..."
                    className="w-full resize-none rounded-lg border border-slate-200 px-3 py-1.5 text-[12px] text-slate-800 outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#2f5bf0] py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#244bd6]"
                >
                  Send enquiry
                </button>
              </div>
            </form>
          </div>

          {/* Right: 3 Steps with Scroll-Driven Blue Line */}
          <div ref={stepsRef} className="space-y-6 lg:col-span-7">
            {steps.map((step, idx) => {
              const stepFill = Math.max(
                0,
                Math.min(1, scrollProgress * steps.length - idx)
              );
              const isActive = stepFill > 0.05;

              return (
                <div key={step.num} className="flex items-stretch gap-5 sm:gap-6">
                  {/* Scroll-driven Vertical Progress Bar */}
                  <div className="relative w-[3.5px] shrink-0 overflow-hidden rounded-full bg-[#e2e8f0]/90">
                    <div
                      className="absolute inset-x-0 top-0 rounded-full bg-gradient-to-b from-[#5b6bff] to-[#4b58f5] transition-[height] duration-75 ease-out"
                      style={{ height: `${(stepFill * 100).toFixed(1)}%` }}
                    />
                  </div>

                  {/* Circular Icon */}
                  <div className="flex shrink-0 items-center justify-center">
                    <img
                      src={step.icon}
                      alt={step.title}
                      className={`h-[68px] w-[68px] object-contain transition-all duration-300 sm:h-[74px] sm:w-[74px] ${
                        isActive
                          ? "drop-shadow-[0_0_20px_rgba(79,131,255,0.65)]"
                          : "opacity-80 drop-shadow-[0_0_8px_rgba(96,165,250,0.2)]"
                      }`}
                    />
                  </div>

                  {/* Step Copy */}
                  <div className="py-0.5">
                    <span className="text-[11px] font-medium tracking-wider text-white/60">
                      {step.num}
                    </span>
                    <h3 className="mt-0.5 text-[19px] font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-[460px] text-[14px] leading-[1.5] text-white/65">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
