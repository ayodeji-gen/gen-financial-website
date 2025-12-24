import React from "react";

const RegulatoryApproach = () => {
  const approaches = [
    {
      title: "Global Standards, Local Expertise",
      description:
        "At GEN, compliance is embedded into everything we do. We operate under a regulatory-first model, ensuring that every product, service, and partnership aligns with the legal frameworks of each jurisdiction we serve. Our internal protocols reflect leading international standards, including robust KYC/AML procedures, strict investor protections, and transparent reporting obligations.",
    },
    {
      title: "Transparency and Oversight",
      description:
        "We maintain open, ongoing dialogue with clients, regulators, and partners through clear disclosures, regular reporting, and rigorous internal audits. Our commitment goes beyond meeting regulatory requirements, we aim to set a higher standard of accountability across the industry.",
    },
    {
      title: "Risk Management & Safeguards",
      description:
        "Our enterprise-wide risk framework proactively identifies, monitors, and mitigates operational, financial, and regulatory risks. Through continuous oversight and advanced controls, we safeguard client assets and uphold the integrity, stability, and resilience of our platforms.",
    },
  ];

  return (
    <div
      className="w-full min-h-screen relative bg-no-repeat bg-cover bg-white"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dfr09lyn8/image/upload/v1766487952/grayscale-photo-building_1_1_wy8sn3.png')",
      }}
    >
      {/* Content Container */}
      <div className="max-w-[1440px] mx-auto w-full h-full flex flex-col justify-center  lg:items-start  relative z-10">
        <div
          style={{ backgroundBlendMode: "multiply" }}
          className="w-full flex-1 h-full  max-w-[50%] px-6 md:p-30 bg-[rgba(230,229,229,1)]/20  backdrop-blur-md flex flex-col gap-17"
        >
          {/* Title */}
          <div className="w-full flex flex-col items-start gap-[16px]">
            <h2 className="font-playfair-display font-medium text-[40px] leading-normal text-primary tracking-[-0.8px]">
              Regulatory Approach
            </h2>
          </div>

          {/* Approaches List */}
          <div className="w-full flex flex-col gap-[32px]">
            {approaches.map((approach, index) => (
              <div key={index} className="flex flex-col gap-[16px]">
                <h3 className="font-opensauce-sans font-semibold text-[24px] leading-normal text-primary tracking-[-0.48px]">
                  {approach.title}
                </h3>
                <p className="font-opensauce-sans text-[16px] leading-[24px] text-secondary">
                  {approach.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegulatoryApproach;
