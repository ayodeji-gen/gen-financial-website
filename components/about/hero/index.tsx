import { images } from "@/utils/images";
import React from "react";

const Hero = () => {
  return (
    <div
      className="h-screen bg-black  px-30  w-full"
      style={{
        backgroundImage: `url(${images.about_bg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col gap-4 text-white h-screen justify-center max-w-[1440px] mx-auto">
        <h1 className="text-[54px] font-playfair-display font-medium leading-[62px]  ">
           Redefining How the World <br /> Invests
        </h1>
        <p className=" font-opensauce-one opacity-[0.8] font-base leading-[24px] max-w-[600px] ">
         Our mission is to connect capital to opportunity, unlocking global market access and 
         enabling wealth creation for investors everywhere.
        </p>
      </div>
    </div>
  );
};

export default Hero;
