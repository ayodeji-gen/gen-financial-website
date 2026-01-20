"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { images } from "@/utils/images";

gsap.registerPlugin(ScrollTrigger);

const ScrollTexts = () => {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const text =
    "We are a financial services group redefining access to the world’s capital markets. Our mission is to build a modern investment infrastructure that empowers individuals, businesses, and institutions to create and grow wealth through innovation and trust.";
  useEffect(() => {
    if (!container.current || !textRef.current) return;

    const words = textRef.current.querySelectorAll(".word");

    
    gsap
      .timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: true,
        },
      })
      .to(
        words,
        {
          opacity: 1,
          stagger: 0.1,
        },
        0
      );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={container}
      className="h-screen bg-white px-4 lg:px-[99px] py-24 "
      style={{
        backgroundImage: `url(${images.illustration.src})`,
        backgroundSize: "cover",
        backgroundPosition: "bottom",
      }}
    >
      <div className="max-w-[1440px] w-full mx-auto flex font-opensauce-one h-full justify-center items-center">
        <p
          ref={textRef}
          className="text-[#3A3A45] text-[32px] lg:text-[48px] font-medium  leading-12 lg:leading-[72px]"
        >
          {text.split(" ").map((word, index) => (
            <span
              key={index}
              className="word inline-block mr-3 mt-3 opacity-30"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
};

export default ScrollTexts;
