import React from "react";
import Image from "next/image";

const Team = () => {
  return (
    <div
      className="w-full relative bg-cover bg-center  lg:pl-30"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dfr09lyn8/image/upload/v1766477716/curtain-wall-building_1_t2ymmj.png')",
      }}
    >
      <div className="max-w-[1440px] w-full mx-auto  relative z-10 flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-0">
        {/* Left Content */}
        <div className="w-full lg:w-[452px] flex flex-col gap-6 text-white lg:sticky lg:top-32">
          <h2 className="font-playfair-display font-medium text-[40px] leading-normal tracking-[-0.8px]">
            The people behind GENFINANCIAL
          </h2>
          <p className="font-opensauce-one text-[16px] leading-[24px] text-[#f7fafd]">
            Our team brings together decades of experience in finance,
            technology, and regulation. United by a shared mission to build the
            future of investing.
          </p>
        </div>

        {/* Right Grid */}
        <div className="w-full lg:w-[752px] grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#fbfbfb] h-[343px] w-full relative overflow-hidden">
            <Image
              src="https://res.cloudinary.com/dfr09lyn8/image/upload/v1765358559/ayo_jjvjte.png"
              alt="Ayo Allu"
              fill
              className="object-cover"
            />
          </div>

          {/* Card 2: Ayo Allu */}
          <div className="bg-[#E6E5E5] h-[343px] w-full p-6 pl-8 flex flex-col justify-between relative">
            <div className="flex flex-col gap-2 mt-14">
              <h3 className="font-opensauce-sans font-extrabold text-[32px] text-primary tracking-[-0.64px]">
                Ayo Allu
              </h3>
              <p className="font-opensauce-sans text-[16px] text-secondary">
                CEO
              </p>
            </div>
            <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center mb-10">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 6L8 10L4 6"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Card 3: Olamide Aremu */}
          <div className="bg-[#e6e5e5] h-[343px] w-full p-6 pl-8 flex flex-col justify-between relative">
            <div className="flex flex-col gap-2 mt-14">
              <h3 className="font-opensauce-sans font-extrabold text-[32px] text-primary tracking-[-0.64px]">
                Olamide Aremu
              </h3>
              <p className="font-opensauce-sans text-[16px] text-secondary">
                CFO
              </p>
            </div>
            <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center mb-10">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 6L8 10L4 6"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Card 4: Image Placeholder */}
          <div className="bg-[#fbfbfb] h-[343px] w-full relative overflow-hidden">
            <Image
              src="https://res.cloudinary.com/dfr09lyn8/image/upload/v1765358525/olamide_z8nbgt.png"
              alt="Olamide Aremu"
              fill
              className="object-cover"
            />
          </div>

          {/* Card 5: Image Placeholder */}
          <div className="bg-[#fbfbfb] h-[343px] w-full relative overflow-hidden">
            <Image
              src="https://res.cloudinary.com/dfr09lyn8/image/upload/v1765358531/Babatunde_Esanju_c4li7p.png"
              alt="Tunde Esanju"
              fill
              className="object-cover"
            />
          </div>

          {/* Card 6: Tunde Esanju */}
          <div className="bg-[#e6e5e5] h-[343px] w-full p-6 pl-8 flex flex-col justify-between relative">
            <div className="flex flex-col gap-2 mt-14">
              <h3 className="font-opensauce-sans font-extrabold text-[32px] text-primary tracking-[-0.64px]">
                Tunde Esanju
              </h3>
              <p className="font-opensauce-sans text-[16px] text-secondary">
                CTO
              </p>
            </div>
            <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center mb-10">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 6L8 10L4 6"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
