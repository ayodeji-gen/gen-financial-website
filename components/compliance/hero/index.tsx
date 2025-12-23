import { images } from "@/utils/images";
import React from "react";

const Hero = () => {
  return (
    <div
      className="w-full h-screen relative bg-cover bg-center bg-[#000f1b]"
      style={{
        backgroundImage: `url(${images.compliance_bg.src})`,
      }}
    >
      {/* Content Container */}
      <div className="max-w-[1440px] mx-auto h-full bg-blue-500 flex flex-col justify-center relative z-10">
        <div className="flex flex-col gap-[40px] max-w-[640px] pl-6 md:pl-[120px]  bg-red-900 text-white">
          {/* Title and Description */}
          <div className="flex flex-col gap-[16px]">
            <h1 className="font-playfair-display font-medium text-[54px] leading-[62px] tracking-[-1.08px]">
              Setting the Standard for Global Compliance
            </h1>
            <p className="font-opensauce-one text-[16px] leading-[24px] tracking-[-0.32px] opacity-80">
              At GEN, regulatory excellence isn't just part of our process; it's
              the core of who we are. We operate with full transparency, rigorous
              oversight, and unwavering accountability to protect investors and
              uphold the highest global standards.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-[16px] flex-wrap">
            <button className="bg-white text-primary font-opensauce-one font-bold text-[16px] leading-[24px] px-[24px] py-[12px] rounded-full border border-black hover:bg-gray-100 transition-colors">
              Read Our Disclosures
            </button>
            <button className="bg-transparent text-white font-opensauce-one font-bold text-[16px] leading-[24px] px-[24px] py-[12px] rounded-full border border-white hover:bg-white/10 transition-colors">
              Speak With Compliance
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;