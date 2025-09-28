"use client";
import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import MotionCard from "../ui/MotionCard";

// import { Button } from "@nextui-org/button";
import { Card, CardBody } from "@nextui-org/card";
import { Tooltip } from "@nextui-org/tooltip";

import { Education } from "../Education";
import { iconType, educationType } from "@/app/types";
import { educationList, techonologyIconList, whoAmIData } from "@/app/utils";
import aboutAnimation, { revealNow } from "../../utils/aboutSectionAnimations";
import IconComponent from "../ui/IconComponent";
import GitHubHeatmap from "../GitHubHeatmap";
import StatusIndicator from "../ui/StatusIndicator";
const { profession, whoAmI, quote } = whoAmIData;

export const Home = () => {
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    if (mq.matches) {
      aboutAnimation.whoAmIAnimation();
      aboutAnimation.professionAnimation();
      aboutAnimation.quoteAnimation();
      aboutAnimation.techonologyIconListAnimation();
      aboutAnimation.verticalImageAnimation();
      aboutAnimation.educationContentAnimation();
    } else {
      aboutAnimation.mobileAnimation();
    }

    // Fallback: ensure elements hidden with opacity-0 are revealed after hydration
    const t = setTimeout(() => {
      revealNow();
    }, 250);

    return () => clearTimeout(t);
  }, []);

  return (
    <div className="grid grid-rows-8 grid-cols-4 lg:grid-cols-3 gap-5">
      <MotionCard className="col-span-full lg:row-start-2 lg:row-span-2 lg:col-start-2 lg:col-span-1 rounded-xl overflow-hidden border-2 border-transparent hover:border-green-700 transition-colors duration-200 bg-white shadow-lg">
        <div className="flex items-center justify-center h-full">
          <GitHubHeatmap />
        </div>
      </MotionCard>

      <MotionCard className="col-span-full lg:row-start-1 lg:row-span-1 lg:col-span-2">
        <Card className="h-full border-2 border-transparent hover:border-blue-700 transition-colors duration-200 opacity-0 mobile-animation whoAmICard">
          <CardBody className="flex flex-col gap-2">
            <div className="text-3xl text-blue-600 font-bold mb-2">Hi, I&apos;m Adithya S</div>
            <div className="text-lg text-gray-400 mb-4">{whoAmI}</div>
          </CardBody>
        </Card>
      </MotionCard>

      <MotionCard className="col-span-full row-start-2 row-end-3 lg:row-start-2 lg:col-start-1 lg:col-span-1">
        <Card className="h-full border-2 border-transparent hover:border-blue-700 transition-colors duration-200 bg-abyss-blue opacity-0 mobile-animation professionCard">
          <a
            href="https://open.spotify.com/album/2UJcKiJxNryhL050F5Z1Fk"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full h-full transition-transform hover:scale-105"
            style={{ position: 'relative' }}
          >
            <img
              src="/images/NirvanaNevermindalbumcover.jpg"
              alt="Spotify"
              className="w-full h-full object-cover rounded-xl"
              style={{ display: 'block', width: '100%', height: '100%' }}
            />
          </a>
        </Card>
      </MotionCard>

      <MotionCard className="hidden lg:flex col-span-2 lg:row-start-3 lg:row-span-1 lg:col-start-3 lg:col-span-1">
        <Card className="h-full border-2 border-transparent hover:border-blue-700 transition-colors duration-200 bg-abyss-blue opacity-0 mobile-animation quoteCard">
          <CardBody className="justify-center items-center lg:row-start-2 lg:cols-start-4">
            <div className="text-3xl font-bold text-center">
              &#34;{quote}&#34;
            </div>
          </CardBody>
        </Card>
      </MotionCard>

      <MotionCard className="col-span-full lg:row-start-3 lg:row-span-2 lg:col-start-1 lg:col-span-1">
        <Card className="h-full border-2 border-transparent hover:border-blue-700 transition-colors duration-200 opacity-0 mobile-animation technologyIconList">
          <CardBody className="gap-4">
            <h2 className="text-3xl font-bold">
              Tech Stack
            </h2>

            <div className="flex flex-wrap justify-start lg:justify-start gap-x-10 gap-y-6">
              {techonologyIconList.map(({ name, icon }: iconType) => (
                <Tooltip
                  key={`technology-item-${name}`}
                  content={name}
                >
                  <IconComponent icon={icon} />
                </Tooltip>
              ))}
            </div>
          </CardBody>
        </Card>
      </MotionCard>

      {/* Code Bento Box */}
      <MotionCard className="block col-span-full lg:col-span-1 lg:row-start-2 lg:col-start-3">
        <Card className="h-full border-2 border-transparent hover:border-blue-700 transition-all duration-300 bg-[#1a1b1e]">
          <CardBody className="relative overflow-hidden rounded-xl">
            <div className="w-full h-full flex flex-col items-center justify-center p-6 hover:scale-105 transition-transform duration-300 space-y-4">
              <div className="text-xl font-bold text-white text-center">
                {"< Code />"}
                <span className="block mt-2 text-blue-400">with Passion</span>
              </div>
              <div className="mt-4 flex flex-col space-y-3 w-full max-w-[200px]">
                <StatusIndicator 
                  status="online" 
                  statusText="Ready to Code"
                  className="bg-[#2a2b2e] rounded-lg p-2 hover:bg-[#2f3033] transition-colors"
                />
                <StatusIndicator 
                  status="building" 
                  statusText="Building the Future"
                  className="bg-[#2a2b2e] rounded-lg p-2 hover:bg-[#2f3033] transition-colors"
                />
              </div>
            </div>
          </CardBody>
        </Card>
      </MotionCard>

      {/* vertical img */}
      <div className="hidden lg:block lg:row-start-1 lg:row-span-1 lg:col-start-3 lg:h-[350px] rounded-xl relative opacity-0 mobile-animation verticalImage">
        <div className="w-full h-full border-2 border-transparent hover:border-blue-700 transition-all duration-200 rounded-xl -hue-rotate-60 saturate-50 sepia hover:hue-rotate-0 hover:saturate-100 hover:sepia-0 hover:scale-105">
          <Image
            src="/images/profile.jpg"
            priority={true}
            alt="profile image"
            fill
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              borderRadius: "15px",
            }}
          />
        </div>
      </div>

      <MotionCard className="col-span-full lg:row-start-4 lg:row-span-1 lg:col-start-2 lg:col-span-2">
        <Card className="h-full border-2 border-transparent hover:border-blue-700 transition-colors duration-200 educationContent">
          {/* Timeline decoration SVG */}
          <svg className="hidden lg:block absolute top-0 -right-7" width="200" height="200" viewBox="0 0 24 24" stroke="#232323" fill="none">
            <path d="M4 16l6 -7l5 5l5 -6"/>
            <circle cx="15" cy="14" r="1"/>
            <circle cx="10" cy="9" r="1"/>
            <circle cx="4" cy="16" r="1"/>
            <circle cx="20" cy="8" r="1"/>
          </svg>
          <CardBody className="gap-2 flex-wrap">
            <h2 className="text-3xl font-bold">Education</h2>

            <div className="flex flex-col lg:flex-col gap-2">
              {educationList.map((education: educationType) => (
                <Education
                  key={`education-item-${education.career}`}
                  career={education.career}
                  years={education.years}
                  description={education.description}
                />
              ))}
            </div>
          </CardBody>
        </Card>
      </MotionCard>
    </div>
  );
};

export default Home;
