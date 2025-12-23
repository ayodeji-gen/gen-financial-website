import { images } from "@/utils/images";
import React from "react";

const Hero = () => {
  return (
    <div
      className="h-screen bg-[#F7F5F0]  px-30  w-full"
      style={{
        backgroundImage: `url(${images.home_bg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col gap-4 h-screen justify-center max-w-[1440px] mx-auto">
        <h1 className="text-[54px] font-playfair-display font-medium leading-[62px] text-primary ">
          Global Investing. <br /> Reimagined.
        </h1>
        <p className="text-secondary font-opensauce-one font-base leading-[24px] max-w-[600px] ">
          We empower investors - people and institutions - with technology,
          regulatory strength, and access to invest across borders.
        </p>
      </div>
    </div>
  );
};

export default Hero;
