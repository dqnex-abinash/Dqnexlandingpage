import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/LOGO.png";

const navItems = [
  { label: "SOLUTIONS", href: "/#solutions" },
  { label: "PLATFORM", href: "/#platform" },
  { label: "PRODUCT PREVIEWS", href: "/#product-previews" },
  { label: "HOW IT WORKS", href: "/#how-it-works" },
  { label: "ABOUT US", href: "/about" },
  { label: "FAQ", href: "/#faq" },
];

const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: "16",
  height: "16",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const iconBtnClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0b1220] text-white/75 transition-all duration-200 hover:border-white/30 hover:bg-[#131d33] hover:text-white";

const Footer = () => {
  return (
    <footer className="w-full bg-[#060d1b] px-6 pb-8 pt-14 font-sans text-white sm:px-10">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center text-center">
        {/* Centered Logo */}
        <Link to="/" className="inline-block">
          <img
            src={logo}
            alt="DQNeX"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        {/* Centered Navigation Row */}
        <nav
          aria-label="Footer navigation"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {navItems.map((item) =>
            item.href.startsWith("/#") ? (
              <a
                key={item.label}
                href={item.href}
                className="text-[12px] font-semibold tracking-wider text-white/90 transition-colors hover:text-[#78a6f7]"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="text-[12px] font-semibold tracking-wider text-white/90 transition-colors hover:text-[#78a6f7]"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Circular Social Icons (LinkedIn, YouTube, X, Instagram) */}
        <div className="mt-7 flex items-center justify-center gap-3.5">
          <a href="#" aria-label="LinkedIn" className={iconBtnClass}>
            <svg {...svgProps}>
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>

          <a href="#" aria-label="YouTube" className={iconBtnClass}>
            <svg {...svgProps}>
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48" />
            </svg>
          </a>

          <a href="#" aria-label="X" className={iconBtnClass}>
            <svg {...svgProps}>
              <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
              <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
            </svg>
          </a>

          <a href="#" aria-label="Instagram" className={iconBtnClass}>
            <svg {...svgProps}>
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>

        {/* Address */}
        <p className="mt-7 max-w-[420px] text-[13.5px] leading-[1.6] text-white/55">
          Begur Road, Second Floor, No. 60, Rajkumar
          <br />
          Road, Nyanapahalli Main Road, Bengaluru,
          <br />
          Karnataka, India
        </p>

        {/* Bottom Divider & Copyright */}
        <div className="mt-9 w-full border-t border-white/10 pt-6">
          <p className="text-[12.5px] font-medium text-white/85">
            &copy; {new Date().getFullYear()} DQNeX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
