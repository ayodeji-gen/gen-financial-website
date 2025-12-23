import React from "react";

const Commitment = () => {
  return (
    <div
      className="w-full min-h-screen relative bg-cover bg-center bg-[#faf9f9] py-[96px]"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dfr09lyn8/image/upload/v1766487934/grayscale-photo-building_1_pkw6al.png')",
        backgroundPosition: "bottom center",
      }}
    >

      {/* Content Container */}
      <div className="max-w-[1440px] mx-auto flex items-center justify-center lg:justify-end px-6 md:px-[120px] relative z-10">
        <div className="w-full max-w-[452px] flex flex-col gap-[24px]">
          {/* Title */}
          <div className="w-full flex flex-col items-start gap-[16px]">
            <h2 className="font-playfair-display font-medium text-[40px] leading-normal text-primary tracking-[-0.8px]">
              Our Commitment to Compliance
            </h2>
          </div>

          {/* Description */}
          <div className="w-full max-w-[400px] flex flex-col gap-[16px]">
            <p className="font-opensauce-sans text-[16px] leading-[24px] text-secondary">
              At GEN, we believe trust is earned, and it begins with a
              dedication to regulatory excellence. As we build the infrastructure
              that powers borderless investing, every platform, service, and
              partnership we deliver is held to the highest standards of
              oversight and legal compliance in every jurisdiction we serve. Our
              governance framework is built to protect investors, preserve market
              integrity, and ensure complete transparency, empowering our clients
              to trade, invest, and grow with confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Commitment;
