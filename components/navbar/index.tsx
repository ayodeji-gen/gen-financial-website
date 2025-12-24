"use client";
import { images } from "@/utils/images";
import { ChevronDownIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { usePathname } from "next/navigation";

interface NavbarProps {
  hideOnScroll?: boolean;
}

const Navbar = ({ hideOnScroll = true }: NavbarProps) => {
  const [hidden, setHidden] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const { scrollY } = useScroll();
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();
  const [closeTimeout, setCloseTimeout] = useState<NodeJS.Timeout | null>(null);

  const isLightText =
    pathname.includes("/about-us") ||
    pathname.includes("/compliance") ||
    pathname.includes("/contact");

  const handleDropdownOpen = () => {
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      setCloseTimeout(null);
    }
    setIsCompanyDropdownOpen(true);
  };

  const handleDropdownClose = () => {
    const timeout = setTimeout(() => {
      setIsCompanyDropdownOpen(false);
    }, 150); // 150ms delay before closing
    setCloseTimeout(timeout);
  };

  useEffect(() => {
    return () => {
      if (closeTimeout) {
        clearTimeout(closeTimeout);
      }
    };
  }, [closeTimeout]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setHasScrolled(latest > 50);
    if (!hideOnScroll) return; // Don't hide if prop is false

    const difference = latest - lastScrollY;

    if (Math.abs(difference) > 50) {
      setHidden(difference > 0);
      setLastScrollY(latest);
    }
  });

  return (
    <motion.nav
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`h-fit bg-transparent fixed w-full top-0 z-30 px-30 font-opensauce-one ${
        hasScrolled ? "backdrop-blur-xl" : ""
      }`}
    >
      {/* Desktop Navigation */}
      <div
        className={`hidden lg:flex max-w-[1440px] mx-auto  py-7 items-center justify-between ${
          isLightText ? "text-white" : "text-[#0A0D12]"
        }`}
      >
        <div className="flex items-center gap-20">
          <Link href="/">
            <Image
              src={images.logo}
              alt="Logo"
              width={247}
              height={25}
              className={isLightText ? "brightness-0 invert" : ""}
            />
          </Link>
        </div>
        <div className="flex gap-10 font-semibold">
          <div
            className="relative flex items-end gap-1 cursor-pointer"
            onMouseEnter={handleDropdownOpen}
            onMouseLeave={handleDropdownClose}
          >
            <p>Company</p>
            <ChevronDownIcon className="w-5 h-5" />

            {/* Invisible bridge to prevent gap issues */}
            {isCompanyDropdownOpen && (
              <div className="absolute top-full left-0 right-0 h-2" />
            )}

            {/* Dropdown Menu */}
            {isCompanyDropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                <div className="bg-[#13161b] rounded-[12px] py-[26px] px-2 min-w-[211px] shadow-lg">
                  <Link
                    href="/about-us"
                    className="flex items-center px-[16px] py-[10px] rounded-[8px] hover:bg-white/10 hover:rounded-[8px] transition-colors"
                  >
                    <p className="font-opensauce-one font-medium text-[16px] leading-[24px] text-white">
                      About Us
                    </p>
                  </Link>
                  <Link
                    href="/compliance"
                    className="flex items-center px-[16px] py-[10px] rounded-[8px] hover:bg-white/10 hover:rounded-[8px] transition-colors"
                  >
                    <p className="font-opensauce-one font-medium text-[16px] leading-[24px] text-white">
                      Compliance
                    </p>
                  </Link>
                  <Link
                    href="/"
                    className="flex items-center px-[16px] py-[10px] rounded-[8px] hover:bg-white/10 hover:rounded-[8px] transition-colors"
                  >
                    <p className="font-opensauce-one font-medium text-[16px] leading-[24px] text-white">
                      People
                    </p>
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link href="/contact" className="flex items-end gap-1 cursor-pointer">
            <p>Contact</p>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`flex lg:hidden items-center justify-between px-4 py-3 ${
          isLightText ? "text-white" : "text-[#0A0D12]"
        }`}
      >
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg cursor-pointer hover:bg-[#2A2A3E] transition-colors">
            <Image
              src={images.menu}
              alt="Menu"
              className={`w-6 h-6 ${isLightText ? "brightness-0 invert" : ""}`}
            />
          </button>
          <Link href="/">
            <Image
              src={images.logo}
              alt="Logo"
              width={48}
              height={16}
              className={isLightText ? "brightness-0 invert" : ""}
            />
          </Link>
        </div>
        <Link
          href="/login"
          className={`border flex items-center justify-center ${
            isLightText ? "border-white" : "border-[#0A0D12]"
          } rounded-[6.7px] px-[17px] py-[7px] text-sm font-medium w-[110px]`}
        >
          Log in
        </Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
