import React from "react";
import Image from "next/image";
import { images } from "@/utils/images";

const WhatDrivesUs = () => {
  return (
    <section
      className="bg-white h-screen px-6 md:px-30 py-[96px] w-full relative overflow-hidden"
      style={{
        backgroundImage: `url(${"https://res.cloudinary.com/dfr09lyn8/image/upload/v1766164386/low-angle-view-skyscraper-foggy-weather_1_1_fwpqyl.png"})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-[1440px] mx-auto flex flex-col justify-center  gap-[68px]  h-full relative z-10">
        <h2 className="font-playfair-display font-medium text-[40px] leading-normal text-primary tracking-[-0.8px]">
          What Drives Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[78px]">
          {/* Regulatory-First */}
          <div className="flex flex-col gap-10">
            <Image src={images.hammer} alt="Vector" />

            <div className="flex flex-col gap-4">
              <h3 className="font-opensauce-sans font-semibold text-[24px] leading-normal text-primary tracking-[-0.48px]">
                Regulatory-First
              </h3>
              <p className="font-opensauce-sans font-regular text-[16px] leading-[24px] text-secondary opacity-80">
                We operate with rigorous compliance and governance, building
                trust through transparency, investor protection, and adherence
                to global regulatory standards.
              </p>
            </div>
          </div>

          {/* Technology-Led */}
          <div className="flex flex-col gap-10">
            <Image src={images.group239528} alt="Vector" />
            <div className="flex flex-col gap-4">
              <h3 className="font-opensauce-sans font-semibold text-[24px] leading-normal text-primary tracking-[-0.48px]">
                Technology-Led
              </h3>
              <p className="font-opensauce-sans font-regular text-[16px] leading-[24px] text-secondary opacity-80">
                Our advanced infrastructure, AI-driven insights, and seamless
                user experience simplify investing and empower smarter
                decisions.
              </p>
            </div>
          </div>

          {/* Borderless Access */}
          <div className="flex flex-col gap-10">
            <Image src={images.group239530} alt="Vector" />
            <div className="flex flex-col gap-4">
              <h3 className="font-opensauce-sans font-semibold text-[24px] leading-normal text-primary tracking-[-0.48px]">
                Borderless Access
              </h3>
              <p className="font-opensauce-sans font-regular text-[16px] leading-[24px] text-secondary opacity-80">
                We break down geographic barriers, connecting investors to
                global markets, multi-currency opportunities, and cross-border
                investing, all in one platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatDrivesUs;
