import Hero from "@/components/compliance/hero";
import Commitment from "@/components/compliance/commitment";
import RegulatoryApproach from "@/components/compliance/regulatory-approach";
import React from "react";
import Disclosure_Policies from "@/components/compliance/disclosures&policies";
import LicenseReg from "@/components/compliance/license&regulations";


const CompliancePage = () => {
  return (
    <div>
      <Hero />
      <Commitment />
      <RegulatoryApproach />
      <LicenseReg />
      <Disclosure_Policies />
    </div>
  );
};

export default CompliancePage;
