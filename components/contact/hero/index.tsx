import React from "react";
import { images } from "@/utils/images";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="bg-[#0f001b] w-full min-h-screen relative flex items-center px-6 md:px-12 lg:px-[120px] py-16 md:py-20 overflow-hidden">
      {/* Content Container */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex items-center justify-between">
        {/* Text Content */}
        <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 max-w-[640px] w-full">
          {/* Title */}
          <h1 className="font-playfair-display font-medium text-[36px] md:text-[44px] lg:text-[54px] leading-[44px] md:leading-[52px] lg:leading-[62px] text-white tracking-[-0.72px] md:tracking-[-0.88px] lg:tracking-[-1.08px]">
            Get in Touch with the GenFinancial Team
          </h1>

          {/* Description */}
          <p className="font-opensauce-sans text-[14px] md:text-[15px] lg:text-[16px] leading-[22px] md:leading-[23px] lg:leading-[24px] text-white opacity-80 tracking-[-0.28px] md:tracking-[-0.3px] lg:tracking-[-0.32px]">
            We're here to help with inquiries, partnerships, and support.
            Contact us and a member of our team will respond shortly.
          </p>
        </div>

 
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[500px] lg:w-[560px] 2xl:w-[700px] h-[400px] lg:h-[599px]">
          <Image
            src={images.contact_img}
            alt="Contact illustration"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
