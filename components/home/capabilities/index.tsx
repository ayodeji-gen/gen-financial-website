import React from "react";

const capabilities = [
  {
    title: "Global Brokerage",
    description:
      "We provide secure, compliant, and seamless access to global capital markets, enabling trading and investing across equities, ETFs, fixed income, and alternative assets in multiple jurisdictions.",
  },
  {
    title: "Advisory",
    description:
      "Through our US SEC-Registered Investment Advisor (RIA), we deliver personalized strategies, model portfolios, and discretionary account management designed to help investors achieve their goals with intelligence and discipline.",
  },
  {
    title: "Payments",
    description:
      "We power cross-border investing with multi-currency funding, FX execution, and seamless cash management solutions, making it simple to move and deploy capital across borders.",
  },
  {
    title: "Execution",
    description:
      "Our institutional-grade infrastructure supports broker-dealers, asset managers, and corporates with execution services, liquidity sourcing, and customized trading solutions across asset classes and markets.",
  },
  {
    title: "Treasury",
    description:
      "We help businesses manage liquidity and optimize returns through corporate investment accounts, policy-aligned portfolios, and tailored treasury solutions designed for global scale.",
  },
  {
    title: "Infrastructure",
    description:
      "GEN powers the next generation of financial platforms with turnkey brokerage infrastructure, regulatory support, and technology integration, enabling partners to launch and scale investing products quickly and compliantly.",
  },
];

const Capabilities = () => {
  return (
    <section className="bg-[#eee] h-full px-6 md:px-[120px] py-[96px] w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-[68px]">
        <h2 className="font-playfair-display font-medium text-[40px] leading-normal text-primary tracking-[-0.8px]">
          Explore Our Capabilities
        </h2>
        <div className="flex flex-col gap-8  w-full max-w-[650px]">
          {capabilities.map((item, index) => (
            <div key={index} className="flex flex-col gap-4">
              <h3 className="font-opensauce-sans font-semibold text-[24px] leading-normal text-primary tracking-[-0.48px]">
                {item.title}
              </h3>
              <p className="font-opensauce-sans font-regular text-[16px] leading-[24px] text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
