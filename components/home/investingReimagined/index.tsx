import React from "react";
import Image from "next/image";
import { images } from "@/utils/images";

const InvestingReimagined = () => {
  return (
    <section className="bg-[#faf9f9] h-screen px-6 md:px-[120px] pt-[96px] w-full relative overflow-hidden">
      <div className="max-w-[1440px] relative mx-auto flex flex-col lg:flex-row justify-between  items-center gap-[10px] h-full">
        {/* Left Content */}
        <div className="flex-1 flex flex-col gap-[24px] items-start z-10">
          <div className="flex flex-col gap-[24px] max-w-[452px]">
            <h2 className="font-playfair-display font-medium text-[40px] leading-normal text-primary tracking-[-0.8px]">
              Investing, Reimagined
            </h2>
            <p className="font-opensauce-one font-regular text-[16px] leading-[24px] text-secondary">
              Welsly connects everyone to the world’s markets with powerful GEN
              technology.
            </p>
          </div>
          <button className="bg-primary mt-3 text-white font-opensauce-one font-bold text-[16px] leading-[24px] px-[24px] py-[12px] rounded-full hover:opacity-90 transition-opacity">
            Invest with Welsly
          </button>
        </div>

        {/* Right Image (Mobile Mockup) */}
        <div className="relative   lg:mt-0 lg:absolute lg:right-0 lg:bottom-0">
          <Image
            src={images.genMobile}
            alt="Mobile Mockup"
            height={700}
            width={340}
            className="object-contain  object-top w-full lg:max-w-[640px]  lg:max-h-[90vh] "
          />
        </div>
      </div>
    </section>
  );
};

export default InvestingReimagined;
