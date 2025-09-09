"use client";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/data";
import { PinContainer } from "./ui/Pin";

interface Project {
  id: number;
  title: string;
  des: string;
  img: string;
  iconLists: string[];
  link: string;
  deploy: string;
}

const RecentProjects = () => {
  const handleCardClick = (deployLink: string) => {
    if (deployLink && typeof window !== "undefined") {
      window.open(deployLink, "_blank", "noopener,noreferrer");
    }
  };

  const handleGithubClick = (e: React.MouseEvent, githubLink: string) => {
    e.stopPropagation();
    if (githubLink && typeof window !== "undefined") {
      window.open(githubLink, "_blank", "noopener,noreferrer");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  // Safety check for projects array
  if (!projects || !Array.isArray(projects) || projects.length === 0) {
    return (
      <div className="py-20" id="projects">
        <h1 className="heading">
          A small selection of{" "}
          <span className="text-purple">recent projects</span>
        </h1>
        <div className="flex justify-center items-center p-4 mt-10">
          <p className="text-gray-500">No projects available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20" id="projects">
      <h1 className="heading">
        A small selection of{" "}
        <span className="text-purple">recent projects</span>
      </h1>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {projects.map((item: Project) => {
          // Skip invalid items
          if (!item || !item.id) return null;

          return (
            <div
              className="lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw] cursor-pointer"
              key={`project-${item.id}`}
              onClick={() => handleCardClick(item.deploy)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => handleKeyDown(e, () => handleCardClick(item.deploy))}
              aria-label={`View ${item.title} live deployment`}
            >
              <PinContainer
                title={item.title}
                href="#"
              >
                <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[20vh] lg:h-[30vh] mb-10">
                  <div
                    className="relative w-full h-full overflow-hidden lg:rounded-3xl"
                    style={{ backgroundColor: "#13162D" }}
                  >
                    <Image 
                      src="/bg.png" 
                      alt="background pattern" 
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 80vw, 384px"
                      priority={false}
                      quality={75}
                    />
                  </div>
                  {item.img && (
                    <Image
                      src={item.img}
                      alt={`${item.title} preview`}
                      width={400}
                      height={300}
                      className="z-10 absolute bottom-0 object-contain"
                      sizes="(max-width: 640px) 80vw, 400px"
                      quality={75}
                    />
                  )}
                </div>

                <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                  {item.title}
                </h1>

                <p
                  className="lg:text-xl lg:font-normal font-light text-sm line-clamp-2"
                  style={{
                    color: "#BEC1DD",
                    margin: "1vh 0",
                  }}
                >
                  {item.des}
                </p>

                <div className="flex items-center justify-between mt-7 mb-3">
                  <div className="flex items-center">
                    {item.iconLists && Array.isArray(item.iconLists) && item.iconLists.map((icon, index) => {
                      if (!icon) return null;
                      
                      return (
                        <div
                          key={`icon-${item.id}-${index}`}
                          className="border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                          style={{
                            transform: `translateX(-${5 * index + 2}px)`,
                          }}
                        >
                          <Image 
                            src={icon} 
                            alt={`Technology icon`} 
                            width={20}
                            height={20}
                            className="p-1"
                            sizes="20px"
                            quality={75}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div 
                    className="flex justify-center items-center cursor-pointer hover:scale-105 transition-transform"
                    onClick={(e) => handleGithubClick(e, item.link)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        if (item.link && typeof window !== "undefined") {
                          window.open(item.link, "_blank", "noopener,noreferrer");
                        }
                      }
                    }}
                    aria-label={`View ${item.title} source code`}
                  >
                    <p className="flex lg:text-xl md:text-xs text-sm text-purple">
                      GitHub Repository
                    </p>
                    <FaGithub className="ms-3" color="#CBACF9" />
                  </div>
                </div>
              </PinContainer>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentProjects;