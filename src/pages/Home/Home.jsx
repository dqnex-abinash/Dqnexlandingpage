import React from "react";
import HeroSection from "../../components/home/HeroSection";
import BuildSolutions from "../../components/home/BuildSolutions";
import ProductPreviews from "../../components/home/ProductPreviews";
import PlatformShowcase from "../../components/home/PlatformShowcase";
import WhyDQNeXBento from "../../components/home/WhyDQNeXBento";
import HowItWorks from "../../components/home/HowItWorks";
import AboutCollage from "../../components/home/AboutCollage";
import HomeFAQ from "../../components/home/HomeFAQ";
import BusinessEnquiryCTA from "../../components/home/BusinessEnquiryCTA";
import "../../components/home/home.css";

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <BuildSolutions />
      <ProductPreviews />
      <PlatformShowcase />
      <WhyDQNeXBento />
      <HowItWorks />
      <AboutCollage />
      <HomeFAQ />
      <BusinessEnquiryCTA />
    </div>
  );
};

export default Home;
