"use client";

import React, { useState } from "react";
import { images } from "@/utils/images";
import { ChevronRight } from "lucide-react";
import DisclosureModal from "@/components/modals/DisclosureModal";
import { disclosureData } from "@/data/disclosureData";

const Disclosure_Policies = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContent, setSelectedContent] = useState<string | null>(null);

  const cards = [
    {
      title: "Regulatory",
      image: images.hammer1,
      bgColor: "bg-[#ccc]",
      dataId: "regulatory",
    },
    {
      title: "Investor Protection",
      image: images.investors,
      bgColor: "bg-[#dbdbdb]",
      dataId: "investor-protection",
    },
    {
      title: "Disclosures",
      image: images.disclosures,
      bgColor: "bg-[#dbdbdb]",
      dataId: "disclosures",
    },
    {
      title: "Security",
      image: images.security,
      bgColor: "bg-[#ccc]",
      dataId: "security",
    },
  ];

  const handleCardClick = (dataId: string) => {
    setSelectedContent(dataId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedContent(null);
  };

  const currentContent = disclosureData.find(
    (item) => item.id === selectedContent
  );

  return (
    <>
      <section className="bg-white w-full h-full relative min-h-screen pl-30 ">
        <div className="mx-auto max-w-[1440px] w-full h-screen flex  items-center ">
          {/* Title Section */}
          <div className="flex flex-col flex-1 justify-center  gap-[9px] ">
            <h2 className="font-playfair-display font-medium text-[32px] lg:text-[40px] text-[#0a0d12] tracking-[-0.8px]">
              Disclosures and Policies
            </h2>
            <p className="font-opensauce-sans text-[16px] leading-[24px] text-[#414651] max-w-[470px]">
              Transparent information on our operations, compliance, and client
              protections.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 flex-1 h-full gap-0">
            {cards.map((card, index) => (
              <div
                key={index}
                className={`${card.bgColor} h-full flex flex-col p-5 justify-end overflow-hidden relative group cursor-pointer `}
                style={{
                  backgroundImage: `url(${card.image.src})`,
                  backgroundPosition: "center 20%",
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                }}
                onClick={() => handleCardClick(card.dataId)}
              >
              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent ${
                  card.bgColor === "bg-[#ccc]" ? "to-[#cccccc]" : "to-[#dbdbdb]"
                }`}
                style={{
                  top: "41.8%",
                }}
              />

              {/* Card Title with Arrow */}
              <div className="flex items-center relative z-10 gap-[8px]">
                <p className="font-opensauce-sans font-medium text-[20px] leading-[30px] text-[#0a0d12] text-center tracking-[-0.4px]">
                  {card.title}
                </p>
                <ChevronRight className="w-5 h-5 font-[200]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Modal */}
    <DisclosureModal
      isOpen={isModalOpen}
      onClose={handleCloseModal}
      content={currentContent || null}
    />
  </>
  );
};
export default Disclosure_Policies;
