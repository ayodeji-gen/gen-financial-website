import React from "react";
import Image from "next/image";
import { images } from "@/utils/images";

const Footer = () => {
  return (
    <footer className="bg-[#e6e5e5] w-full flex flex-col gap-[120px] relative">
      <div className="w-full max-w-[1440px] mx-auto flex flex-col items-center pt-[64px] pb-[48px]">
        <div className="w-full  px-[32px] flex flex-col items-start">
          <div className="w-full flex flex-wrap items-start gap-[48px_64px]">
            {/* Logo and supporting text */}
            <div className="flex-1 flex flex-col gap-[24px] items-start min-w-[320px] max-w-[320px]">
              <div className="relative w-[247.6px] h-[30.195px]">
                <Image
                  src={images.logo}
                  alt="Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="font-opensauce-one font-regular text-[16px] leading-[24px] text-secondary opacity-80">
                Powering borderless access to global markets.
              </p>
            </div>

            {/* Links */}
            <div className="flex-1 flex flex-wrap items-start gap-[32px] min-w-[800px]">
              {/* Capabilities Column */}
              <div className="flex-1 flex flex-col gap-[16px] min-w-[96px]">
                <p className="font-opensauce-one font-semibold text-[14px] leading-[20px] text-secondary opacity-60">
                  Capabilities
                </p>
                <div className="flex flex-col gap-[12px] font-opensauce-one font-regular text-[18px] text-primary">
                  <p>Global Brokerage</p>
                  <p>Advisory</p>
                  <p>Payments</p>
                  <p>Execution</p>
                  <p>Treasury</p>
                </div>
              </div>

              {/* Industries Column */}
              <div className="flex-1 flex flex-col gap-[16px] min-w-[96px]">
                <p className="font-opensauce-one font-semibold text-[14px] leading-[20px] text-secondary opacity-60">
                  Industries
                </p>
                <div className="flex flex-col gap-[12px] font-opensauce-one font-regular text-[18px] text-primary">
                  <p>Industries</p>
                  <p>Investors</p>
                  <p>Corporates</p>
                  <p>Asset Managers</p>
                  <p>Fintech & Partners</p>
                </div>
              </div>

              {/* Company Column */}
              <div className="flex-1 flex flex-col gap-[16px] min-w-[96px]">
                <p className="font-opensauce-one font-semibold text-[14px] leading-[20px] text-secondary opacity-60">
                  Company
                </p>
                <div className="flex flex-col gap-[12px] font-opensauce-one font-regular text-[18px] text-primary">
                  <p>About us</p>
                  <p>Regulatory & Compliance</p>
                  <p>News</p>
                  <p>Careers</p>
                  <p>Contact</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="w-full flex flex-col items-center py-[48px] bg-[#e6e5e5]">
        <div className="w-full max-w-[1280px] px-[32px] flex flex-col items-start">
          <div className="w-full flex flex-wrap items-center justify-center gap-[24px_32px]">
            <p className="font-regular text-[16px] text-primary">
              <span className="leading-[24px]">© 2025 </span>
              <span className="uppercase leading-[24px]">Genfinancial.</span>
              <span className="leading-[24px]"> All rights reserved.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
