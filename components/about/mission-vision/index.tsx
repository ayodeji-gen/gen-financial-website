import React from "react";

const MissionVision = () => {
  return (
    <div
      className="w-full h-screen relative overflow-hidden bg-cover bg-center bg-[#faf9f9]"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dfr09lyn8/image/upload/v1766477728/curtain-wall-building_1_1_mztwou.png')",
      }}
    >
      {/* Content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-[120px] h-full flex justify-end items-center">
        <div className="w-full lg:w-[452px] flex flex-col gap-[24px]">
          {/* Title */}
          <div className="w-full flex flex-col items-start gap-[16px]">
            <h1 className="font-playfair-display font-medium text-[40px] leading-normal text-primary tracking-[-0.8px]">
              Shaping the Future of Global Investing
            </h1>
          </div>

          {/* Mission & Vision */}
          <div className="w-full flex flex-col gap-[32px] items-start">
            {/* Mission */}
            <div className="w-full max-w-[400px] flex flex-col gap-[16px] items-center">
              <div className="w-full flex flex-col gap-[4px] items-start">
                <h3 className="font-opensauce-sans font-semibold text-[24px] leading-normal text-primary tracking-[-0.48px]">
                  Mission
                </h3>
              </div>
              <p className="font-opensauce-sans font-regular text-[16px] leading-[24px] text-secondary">
                To transform how the world invests by building the technology,
                infrastructure, and access that power global investing.
              </p>
            </div>

            {/* Vision */}
            <div className="w-full max-w-[400px] flex flex-col gap-[16px] items-center">
              <div className="w-full flex flex-col gap-[4px] items-start">
                <h3 className="font-opensauce-sans font-semibold text-[24px] leading-normal text-primary tracking-[-0.48px]">
                  Vision
                </h3>
              </div>
              <p className="font-opensauce-sans font-regular text-[16px] leading-[24px] text-secondary">
                A world where everyone - individuals, businesses, and
                institutions - has the power to build and grow wealth without
                borders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
