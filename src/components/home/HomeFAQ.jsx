import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqItems = [
  {
    question: "What can DQNeX build for my business?",
    answer:
      "DQNeX builds websites, web applications, and mobile apps. You can also explore its existing business platforms.",
  },
  {
    question: "Which option is right for my business?",
    answer:
      "If you need a strong customer-facing presence, we start with a custom website. If your team needs internal workflows, portals, or mobile tools, we design a tailored web/mobile application or configure one of our platforms like CORRNeX or VerifyNeX.",
  },
  {
    question: "What does CORRNeX help manage?",
    answer:
      "CORRNeX helps corrugated packaging manufacturers manage sales orders, production planning, inventory visibility, batch tracking, and dispatch in one unified platform.",
  },
  {
    question: "Can I try a live demo?",
    answer:
      "Yes! Reach out via the enquiry form and our team will walk you through live product previews and a tailored walkthrough for your workflow.",
  },
  {
    question: "What should I include in my enquiry?",
    answer:
      "Share your business name, what you want to improve or build (website, application, or platform), and any key challenges your team or customers currently face.",
  },
];

const HomeFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="relative w-full bg-[#060d1b] px-6 py-20 text-white sm:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[820px]">
        {/* Section Header */}
        <div className="text-center">
          <span className="section-eyebrow inline-block">
            FAQ
          </span>

          <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight text-white sm:text-[38px] md:text-[42px]">
            Before you get in touch.
          </h2>
        </div>

        {/* Accordion List */}
        <div className="mt-12 space-y-3.5">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1526] transition-colors duration-200 hover:border-white/20"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
                >
                  <span className="text-[16px] font-semibold text-white sm:text-[18px]">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-white/80">
                    {isOpen ? (
                      <Minus className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-8">
                    <p className="text-[15px] leading-[1.6] text-white/70">
                      {item.answer}
                    </p>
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

export default HomeFAQ;
