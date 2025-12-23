import { images } from "@/utils/images";
import Image from "next/image";
import React from "react";

const GlobalReach = () => {
  const countries = [
    { name: "USA", color: "#9b9ea2" },
    { name: "Nigeria", color: "#a9abaf" },
    { name: "UK", color: "#b6b7bb" },
    { name: "Canada", color: "#c3c4c7" },
    { name: "Kenya", color: "#d1d1d3" },
    { name: "Uganda", color: "##DEDEE0" },
  ];

  return (
    <div className=" w-full relative overflow-hidden  bg-white h-screen min-h-[800px]">
      <div className="max-w-[1440px]  mx-auto w-full  relative  h-full">
        {/* Title and Description - Top Right */}
        <div className="h-full  w-full   flex flex-col  items-end gap-[32px] px-6 md:px-[120px]">
          <div className="flex flex-col  md:w-[528px] gap-[16px] py-[96px] xl:mt-25">
            <h2 className="font-playfair-display font-medium text-[40px] leading-[62px] text-primary tracking-[-0.8px]">
              Our Global Reach
            </h2>
            <p className="font-opensauce-one text-[16px] leading-[24px] text-secondary opacity-80 tracking-[-0.32px]">
              We are building a world-class financial ecosystem that connects
              investors and institutions across North America, Europe, and
              Africa. By bridging mature and emerging markets, we enable clients
              to access, trade, and grow capital on a global scale, positioning
              GEN as a trusted gateway to opportunity without borders.
            </p>
          </div>
        </div>

        {/* Dots and Countries - Left Side */}
        <div className="absolute left-0 md:left-[318px] top-[118px] z-10">
          {/* Vertical Line (passes through center of dots) */}
          <div className="absolute left-[4.5px] top-0 w-[1px] h-[500px] bg-[#E5E5E5]" />

          {/* Countries List with Dots */}
          <div className="flex flex-col gap-[64px]">
            {countries.map((country) => (
              <div key={country.name} className="flex gap-[38px] items-center">
                {/* Dot */}
                <div className="w-[10px] h-[10px] rounded-full bg-[#D9D9D9]" />

                {/* Country Name */}
                <p
                  className="font-opensauce-one text-[16px] leading-[24px] tracking-[-0.32px] opacity-80"
                  style={{ color: country.color }}
                >
                  {country.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Globe Image - Bottom Center/Left */}

        <Image
          src={images.globe}
          alt="Global Reach Globe"
          width={1000}
          height={500}
          className="absolute inset-x-0 mx-auto bottom-[-50px] md:bottom-0 object-contain bg-white "
        />
      </div>
    </div>
  );
};

export default GlobalReach;
