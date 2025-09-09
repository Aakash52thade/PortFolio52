"use client";

import { useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import Lottie from "react-lottie";
import { cn } from "@/lib/utils";
import { BackgroundGradientAnimation } from "./GradientBg";
import GridGlobe from "./GridGlobe";
import animationData from "@/data/confetti.json";
import MagicButton from "../MagicButton";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  id,
  title,
  description,
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  id: number;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  // Tech stack arrays - organized by category
  const Frontend = ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"];
  const Backend = ["Node.js", "Express.js", "MongoDB", "SQL", "Redis", "Java"];
  const Tools = ["Git", "Docker", "AWS", "Postman", "Figma"];

  const [copied, setCopied] = useState(false);

  const defaultOptions = {
    loop: copied,
    autoplay: copied,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  const handleCopy = () => {
    const text = "akashbawanthade02@gmail.com";
    navigator.clipboard.writeText(text);
    setCopied(true);
    
    setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  return (
    <div
      className={cn(
        "row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none justify-between flex flex-col space-y-4",
        className
      )}
      style={{
        background: "rgb(4,7,29)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      <div className={`${id === 6 && "flex justify-center"} h-full`}>
        <div className="w-full h-full absolute">
          {img && (
            <img
              src={img}
              alt={img}
              className={cn(imgClassName, "object-cover object-center")}
            />
          )}
        </div>
        <div
          className={`absolute right-0 -bottom-5 ${
            id === 5 && "w-full opacity-80"
          } `}
        >
          {spareImg && (
            <img
              src={spareImg}
              alt={spareImg}
              className="object-cover object-center w-full h-full"
            />
          )}
        </div>
        {id === 6 && (
          <BackgroundGradientAnimation>
            <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
          </BackgroundGradientAnimation>
        )}

        <div
          className={cn(
            titleClassName,
            "group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10"
          )}
        >
          {/* Default content for non-special cards */}
          {id !== 2 && id !== 3 && id !== 6 && (
            <>
              <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-[#C1C2D3] z-10">
                {description}
              </div>
              <div className={`font-sans text-lg lg:text-3xl max-w-96 font-bold z-10`}>
                {title}
              </div>
            </>
          )}

          {/* For the github 3d globe - id 2 */}
          {id === 2 && (
            <>
              <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-[#C1C2D3] z-10">
                {description}
              </div>
              <div className={`font-sans text-lg lg:text-3xl max-w-96 font-bold z-10`}>
                {title}
              </div>
              <GridGlobe />
            </>
          )}

          {/* Tech stack card - id 3 with new grid position */}
          {id === 3 && (
            <div className="flex flex-col h-full w-full relative z-10">
              {/* Header */}
              <div className="mb-3">
                <div className="font-sans text-lg lg:text-2xl font-bold text-white mb-1">
                  {title}
                </div>
                <div className="font-sans font-extralight text-sm text-[#C1C2D3]">
                  {description}
                </div>
              </div>
              
              {/* Tech Stack Container - Optimized for md:col-span-3 md:row-span-2 */}
              <div className="flex-1 overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 lg:gap-3 h-full">
                  {/* Frontend Section */}
                  <div className="flex flex-col">
                    <h3 className="text-xs font-semibold text-[#8b92a8] uppercase tracking-wider mb-2">
                      Frontend
                    </h3>
                    <div className="flex flex-col gap-1.5">
                      {Frontend.map((item, i) => (
                        <div
                          key={i}
                          className="px-2 py-1 text-[10px] lg:text-xs rounded-md text-center bg-[#10132E]/70 text-[#C1C2D3] border border-white/[0.05] hover:border-white/[0.15] hover:bg-[#10132E]/90 transition-all duration-200"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Backend Section */}
                  <div className="flex flex-col">
                    <h3 className="text-xs font-semibold text-[#8b92a8] uppercase tracking-wider mb-2">
                      Backend
                    </h3>
                    <div className="flex flex-col gap-1.5">
                      {Backend.map((item, i) => (
                        <div
                          key={i}
                          className="px-2 py-1 text-[10px] lg:text-xs rounded-md text-center bg-[#10132E]/70 text-[#C1C2D3] border border-white/[0.05] hover:border-white/[0.15] hover:bg-[#10132E]/90 transition-all duration-200"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tools Section */}
                  <div className="flex flex-col sm:col-span-2 md:col-span-1">
                    <h3 className="text-xs font-semibold text-[#8b92a8] uppercase tracking-wider mb-2">
                      Tools & Others
                    </h3>
                    <div className="flex flex-col gap-1.5">
                      {Tools.map((item, i) => (
                        <div
                          key={i}
                          className="px-2 py-1 text-[10px] lg:text-xs rounded-md text-center bg-[#10132E]/70 text-[#C1C2D3] border border-white/[0.05] hover:border-white/[0.15] hover:bg-[#10132E]/90 transition-all duration-200"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Email copy card - id 6 */}
          {id === 6 && (
            <>
              <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-[#C1C2D3] z-10">
                {description}
              </div>
              <div className={`font-sans text-lg lg:text-3xl max-w-96 font-bold z-10`}>
                {title}
              </div>
              <div className="mt-5 relative">
                <div className={`absolute -bottom-5 right-0`}>
                  <Lottie options={defaultOptions} height={200} width={400} />
                </div>
                <MagicButton
                  title={copied ? "Email is Copied!" : "Copy my email address"}
                  icon={<IoCopyOutline />}
                  position="left"
                  handleClick={handleCopy}
                  otherClasses="!bg-[#161A31]"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};