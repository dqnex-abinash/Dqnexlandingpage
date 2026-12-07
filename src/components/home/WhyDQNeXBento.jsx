import React from "react";
import {
  FileText,
  Search,
  Send,
  Check,
  Home,
  Folder,
  Mail,
  Calendar,
  Settings,
} from "lucide-react";
import dentalImg from "../../assets/Dqnex landing page images/Banner animation images/Clinic Website UI UX Design.jpeg";
import jewelleryImg from "../../assets/Dqnex landing page images/Banner animation images/luxury typography design canva _ Indian Saree.jpeg";
import buildingImg from "../../assets/Dqnex landing page images/About dqnex/Rectangle 8.png";

const WindowDots = () => (
  <div className="flex items-center gap-1.5">
    <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
    <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
    <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
  </div>
);

const WhyDQNeXBento = () => {
  return (
    <section className="relative w-full bg-[#060d1b] px-6 py-20 text-white sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[780px] text-center">
          <span className="section-eyebrow inline-block">
            Why DQNeX?
          </span>

          <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight text-white sm:text-[38px] md:text-[44px]">
            Start with your business.
          </h2>

          <p className="mt-3.5 text-[16px] font-normal leading-[1.55] text-white/75 sm:text-[17px]">
            DQNeX is a Bengaluru-based technology consulting and development
            company. Bring us a website you want to improve
          </p>
        </div>

        {/* 2x2 Asymmetric Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1 (Top Left - 5 cols): See an example early */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b1526] p-6 sm:p-8 lg:col-span-5">
            {/* Subtle watermark magnifier */}
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 right-4 h-32 w-32 text-white/[0.05]"
              strokeWidth={1.75}
            />

            {/* Overlapping Browser Concepts Visual */}
            <div className="relative mx-auto h-[185px] w-full max-w-[380px]">
              {/* Back window: Fine Jewellery */}
              <div className="absolute right-0 top-0 w-[72%] overflow-hidden rounded-lg border border-white/15 bg-[#1a2232] shadow-2xl">
                <div className="flex items-center px-2.5 py-1.5 bg-[#151c29]">
                  <WindowDots />
                </div>
                <div className="relative h-[108px] overflow-hidden bg-gradient-to-r from-[#5a4228] via-[#8d6b42] to-[#3f2c18]">
                  <img
                    src={jewelleryImg}
                    alt="Fine Jewellery concept"
                    className="h-full w-full object-cover object-top opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2c1d0f]/85 via-[#2c1d0f]/45 to-transparent p-3">
                    <p className="text-[11px] font-semibold leading-tight text-white">
                      Fine
                      <br />
                      Jewellery
                    </p>
                  </div>
                </div>
              </div>

              {/* Front window: Modern Dental Care */}
              <div className="absolute bottom-1 left-0 w-[78%] overflow-hidden rounded-lg border border-white/20 bg-white text-slate-900 shadow-[0_20px_45px_rgba(0,0,0,0.65)]">
                <div className="flex items-center bg-[#151c29] px-2.5 py-1.5">
                  <WindowDots />
                </div>
                <div className="grid grid-cols-12 items-stretch">
                  <div className="col-span-6 flex flex-col justify-between p-3">
                    <div>
                      <p className="text-[10.5px] font-bold leading-tight text-slate-900">
                        Modern
                        <br />
                        Dental Care
                      </p>
                      <p className="mt-1 text-[7px] leading-snug text-slate-500">
                        General, cosmetic and restorative dentistry.
                      </p>
                    </div>
                    <span className="mt-2 inline-block w-fit rounded bg-[#2563eb] px-2 py-0.5 text-[6.5px] font-medium text-white">
                      Book an Appointment
                    </span>
                  </div>
                  <div className="col-span-6 overflow-hidden bg-slate-100">
                    <img
                      src={dentalImg}
                      alt="Modern Dental Care concept"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6">
              <h3 className="text-[20px] font-semibold text-white">
                See an example early
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.55] text-white/65">
                Explore the website concepts before deciding what you&apos;d
                like to build.
              </p>
            </div>
          </div>

          {/* Card 2 (Top Right - 7 cols): Bring the workflow into the conversation */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b1526] p-6 sm:p-8 lg:col-span-7">
            {/* Request -> Review -> Handoff Visual */}
            <div className="flex flex-col items-center justify-center gap-3 py-4 sm:flex-row sm:gap-0">
              {/* Step: Request */}
              <div className="w-full max-w-[175px] rounded-xl border border-white/10 bg-[#111b2e] p-3.5">
                <div className="flex items-center gap-2 text-[12px] font-medium text-white/85">
                  <FileText className="h-3.5 w-3.5 text-white/60" />
                  <span>Request</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {[80, 62].map((w, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="h-3.5 w-3.5 shrink-0 rounded-[3px] border border-white/25 bg-white/[0.03]" />
                      <div
                        className="h-2 rounded-full bg-white/15"
                        style={{ width: `${w}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="hidden h-[2px] w-7 bg-[#2563eb]/75 sm:block" />

              {/* Step: Review (Active) */}
              <div className="w-full max-w-[215px] rounded-xl border border-blue-400/80 bg-[#0e2040] p-4 shadow-[0_0_28px_rgba(59,130,246,0.3)]">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-white">
                  <Search className="h-4 w-4 text-blue-300" />
                  <span>Review</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {[85, 92, 74].map((w, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] bg-[#2563eb] text-white">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <div
                        className="h-2 rounded-full bg-blue-300/30"
                        style={{ width: `${w}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="hidden h-[2px] w-7 bg-[#2563eb]/75 sm:block" />

              {/* Step: Handoff */}
              <div className="w-full max-w-[175px] rounded-xl border border-white/10 bg-[#111b2e] p-3.5">
                <div className="flex items-center gap-2 text-[12px] font-medium text-white/85">
                  <Send className="h-3.5 w-3.5 text-white/60" />
                  <span>Handoff</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {[78, 60].map((w, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="h-3.5 w-3.5 shrink-0 rounded-[3px] border border-white/25 bg-white/[0.03]" />
                      <div
                        className="h-2 rounded-full bg-white/15"
                        style={{ width: `${w}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[20px] font-semibold text-white">
                Bring the workflow into the conversation
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.55] text-white/65">
                Show us who does the work, where it gets held up, and what needs
                to be easier.
              </p>
            </div>
          </div>

          {/* Card 3 (Bottom Left - 7 cols): Pick the right level of interactivity */}
          <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1526] p-6 sm:grid-cols-12 sm:p-8 lg:col-span-7">
            {/* Curved decorative loop arrow */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 140"
              fill="none"
              className="pointer-events-none absolute bottom-0 left-0 hidden h-[135px] w-[340px] sm:block"
            >
              <path
                d="M12 108 C 85 128, 175 118, 175 82 C 175 56, 128 58, 128 84 C 128 118, 225 118, 305 56"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M278 52 L308 54 L296 82"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="relative z-10 sm:col-span-5">
              <h3 className="text-[22px] font-semibold leading-snug text-white">
                Pick the right level of interactivity
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.55] text-white/65">
                Discuss a straightforward site, an interactive experience, or a
                custom application.
              </p>
            </div>

            {/* Interactive Enquiries App Mockup */}
            <div className="relative z-10 sm:col-span-7 sm:-mb-8 sm:-mr-8">
              <div className="overflow-hidden rounded-tl-xl border border-white/15 bg-[#121926] shadow-2xl">
                <div className="flex items-center border-b border-white/10 bg-[#151d2b] px-3.5 py-2.5">
                  <WindowDots />
                </div>

                <div className="grid grid-cols-12">
                  {/* Left app sidebar */}
                  <div className="col-span-3 flex flex-col items-center gap-3.5 border-r border-white/10 bg-[#121926] py-4 text-white/55">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb] text-white shadow-[0_4px_14px_rgba(37,99,235,0.45)]">
                      <Home className="h-4 w-4" />
                    </span>
                    <Folder className="h-4 w-4" />
                    <Mail className="h-4 w-4" />
                    <Calendar className="h-4 w-4" />
                    <Settings className="h-4 w-4" />
                  </div>

                  {/* Right Enquiries white panel */}
                  <div className="col-span-9 bg-[#eef2f7] p-4 text-slate-900">
                    <h4 className="text-[14px] font-bold text-slate-900">
                      Enquiries
                    </h4>
                    <div className="mt-3 space-y-2 rounded-lg bg-white p-3 shadow-sm">
                      {[78, 86, 68, 82, 72].map((w, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 py-0.5">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-slate-400" />
                          <div
                            className="h-2.5 rounded bg-slate-300"
                            style={{ width: `${w}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4 (Bottom Right - 5 cols): Responsive desktop & mobile preview */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b1526] p-6 sm:p-8 lg:col-span-5">
            {/* Desktop + Mobile Responsive Enquiry Mockup */}
            <div className="relative mx-auto h-[185px] w-full max-w-[360px]">
              {/* Desktop browser */}
              <div className="w-[82%] overflow-hidden rounded-lg border border-white/15 bg-[#f4f6fa] text-slate-900 shadow-2xl">
                <div className="flex items-center bg-[#151c29] px-2.5 py-1.5">
                  <WindowDots />
                </div>
                <div className="grid grid-cols-12">
                  <div className="col-span-4 overflow-hidden bg-[#0e1b30]">
                    <img
                      src={buildingImg}
                      alt="Desktop enquiry preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-8 p-3">
                    <p className="text-[9.5px] font-bold text-slate-900">
                      Enquiry
                    </p>
                    <div className="mt-1.5 space-y-1.5">
                      <div className="rounded border border-slate-200 bg-white px-2 py-1 text-[6.5px] text-slate-400">
                        Your name
                      </div>
                      <div className="rounded border border-slate-200 bg-white px-2 py-1 text-[6.5px] text-slate-400">
                        Email
                      </div>
                      <div className="h-7 rounded border border-slate-200 bg-white px-2 py-1 text-[6.5px] text-slate-400">
                        Project details
                      </div>
                      <div className="rounded bg-[#2563eb] py-1 text-center text-[6.5px] font-semibold text-white">
                        Send Enquiry
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Mobile Phone */}
              <div className="absolute bottom-0 right-1 w-[31%] overflow-hidden rounded-[14px] border-[3px] border-[#1f2937] bg-white p-2 text-slate-900 shadow-[0_18px_36px_rgba(0,0,0,0.6)]">
                <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-slate-800" />
                <p className="text-[8px] font-bold text-slate-900">Enquiry</p>
                <div className="mt-1 space-y-1">
                  <div className="rounded border border-slate-200 px-1.5 py-0.5 text-[5.5px] text-slate-400">
                    Your name
                  </div>
                  <div className="rounded border border-slate-200 px-1.5 py-0.5 text-[5.5px] text-slate-400">
                    Email
                  </div>
                  <div className="h-5 rounded border border-slate-200 px-1.5 py-0.5 text-[5.5px] text-slate-400">
                    Project details
                  </div>
                  <div className="rounded bg-[#2563eb] py-0.5 text-center text-[5.5px] font-semibold text-white">
                    Send Enquiry
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-[20px] font-semibold text-white">
                See an example early
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.55] text-white/65">
                Explore the website concepts before deciding what you&apos;d
                like to build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyDQNeXBento;
