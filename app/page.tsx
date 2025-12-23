import Hero from "@/components/home/hero";
import ScrollTexts from "@/components/home/scrollTexts";
import Capabilities from "@/components/home/capabilities";
import WhatDrivesUs from "@/components/home/whatDrivesUs";
import InvestingReimagined from "@/components/home/investingReimagined";
import Image from "next/image";

export default function Home() {
  return (
    <main className="">
      <Hero />
      <ScrollTexts />
      <Capabilities />
      <WhatDrivesUs />
      <InvestingReimagined />
    </main>
  );
}
