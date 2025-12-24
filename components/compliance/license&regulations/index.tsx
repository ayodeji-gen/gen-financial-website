import React from "react";
import { images } from "@/utils/images";

const LicenseReg = () => {
  return (
    <section className="bg-[#faf9f9] w-full min-h-screen h-screen relative flex items-center justify-center lg:pr-30 py-16 md:py-20 lg:py-24 overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 "
        style={{
          backgroundImage: `url(${images.iGroup.src})`,
          backgroundSize: "cover",
          backgroundPosition: "left center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-[1440px] w-full  mx-auto h-full flex items-end justify-end">
        <div className="flex flex-col gap-6 md:gap-8 max-w-[452px] w-full xl:mb-[13vh]">
          {/* Title */}
          <h2 className="font-playfair-display font-medium text-[32px] md:text-[36px] lg:text-[40px] text-[#0a0d12] tracking-[-0.64px] md:tracking-[-0.72px] lg:tracking-[-0.8px]">
            Licenses & Registrations
          </h2>

          {/* Description */}
          <p className="font-opensauce-sans text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[23px] lg:leading-[24px] text-[#414651]">
            GEN INVEST LLC: A U.S. SEC-Registered Investment Adviser, providing
            advisory services and wealth management solutions in full compliance
            with U.S. securities laws.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LicenseReg;
