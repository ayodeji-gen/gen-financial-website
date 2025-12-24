"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import { images } from "@/utils/images";

export interface DisclosureContent {
  id: string;
  title: string;
  description: string;
  items: {
    title: string;
    description: string;
  }[];
}

interface DisclosureModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: DisclosureContent | null;
}

const DisclosureModal: React.FC<DisclosureModalProps> = ({
  isOpen,
  onClose,
  content,
}) => {
  // Close modal on ESC key press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,15,27,0.5)] backdrop-blur-sm p-6 md:p-8 lg:p-12"
      onClick={onClose}
    >
      <div className="relative w-full max-w-[95%] md:max-w-[90%] lg:max-w-[1095px]">
        {/* Close Button - Positioned relative to modal card */}
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 md:-top-4 md:-right-4 lg:-top-10 lg:-right-14 p-2 bg-white hover:bg-gray-100 rounded-full transition-colors shadow-lg z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 md:w-6 md:h-6 text-[#414651]" />
        </button>

        <div
          className="relative bg-white rounded-[12px] w-full max-h-[80vh] md:max-h-[85vh] overflow-y-auto "
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-6 md:gap-7 lg:gap-8 p-8 md:p-10 lg:p-12 xl:p-[78px]">
            {/* Header */}
            <div className="flex flex-col gap-4 md:gap-5 lg:gap-6">
              <h2 className="font-opensauce-sans font-semibold text-[24px] md:text-[28px] lg:text-[32px] text-[#0a0d12] tracking-[-0.48px] md:tracking-[-0.56px] lg:tracking-[-0.64px]">
                {content.title}
              </h2>
              <p className="font-opensauce-sans text-[18px] md:text-[20px] lg:text-[24px] leading-[28px] md:leading-[32px] lg:leading-[36px] text-[#414651] tracking-[-0.36px] md:tracking-[-0.4px] lg:tracking-[-0.48px]">
                {content.description}
              </p>
            </div>

            {/* List Items */}
            <ol className="flex flex-col gap-6 md:gap-7 lg:gap-8 list-decimal pl-5 md:pl-6">
              {content.items.map((item, index) => (
                <li
                  key={index}
                  className="font-opensauce-sans text-[18px] md:text-[20px] lg:text-[24px] leading-[28px] md:leading-[32px] lg:leading-[36px] tracking-[-0.36px] md:tracking-[-0.4px] lg:tracking-[-0.48px]"
                >
                  <span className="font-medium text-[#0a0d12]">
                    {item.title}
                  </span>{" "}
                  <span className="font-normal text-[#414651]">
                    {item.description}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Decorative Background Pattern */}
          <div className="sticky bottom-0 left-0  right-0 h-full overflow-hidden pointer-events-none ">
            <Image
              src={images.Clippath}
              alt=""
              className="object-cover object-bottom"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclosureModal;
