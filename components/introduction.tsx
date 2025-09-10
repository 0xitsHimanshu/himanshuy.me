"use client";
import { SectionWrapper } from "./section-wrapper";
import { IntroCont } from "./intro-cont";
import myImage from "../assests/images/image.jpg";
import Image from "next/image";
import Link from "next/link";
import { DiscordPresence } from "./ui/discord";
import { Tip } from "./ui/tip";
import { CardContainer, CardItem } from "./3d-card";

/**
 * Renders the introduction section of the website, including a personal bio, Discord activity presence,
 * and a floating profile image card. The section is responsive and adapts layout for mobile and desktop views.
 *
 * @component
 * @returns {JSX.Element} The rendered introduction section.
 *
 * @example
 * <Introduction />
 *
 * @remarks
 * - Displays the user's name, description, and a floating profile image.
 * - Shows real-time Discord presence using the `DiscordPresence` component.
 * - Includes a stylized bio with interactive tooltips for key terms.
 * - Uses Tailwind CSS for styling and responsive design.
 */
export const Introduction = () => {
  return (
    <SectionWrapper>
      <div className="flex flex-col py-6 pt-16 md:pt-6" id="top">
        <div className="flex w-full justify-between items-start md:items-center mb-12 md:mb-24 flex-col md:flex-row gap-6 md:gap-0">
          <div className="w-full md:w-auto">
            <IntroCont
              name="Himanshu"
              des={["Software Engineer.", "Tech Enthusiast."]}
            />
          </div>
          <div className="relative cursor-pointer animate-float hidden md:block mr-8">
            <CardContainer className="cursor-pointer overflow-hidden">
              <Link href="" target="_blank">
                <div className="overflow-hidden">
                  <CardItem>
                    <Image
                      src={myImage}
                      alt={"platform"}
                      width={400}
                      height={400}
                      className="rounded-[3rem]"
                    />
                  </CardItem>
                </div>
              </Link>
            </CardContainer>
          </div>
        </div>
        <div className="flex justify-between items-center w-full flex-col md:flex-row gap-8">
          <div className="md:w-[50%] w-full">
            <p className="font-jetbrain mb-4 text-2xl text-sky-200/95 md:hidden">
              activity
            </p>
            <DiscordPresence
              userId={process.env.NEXT_PUBLIC_DISCORD_USER_ID || ""}
              username={".whyhimanshu"}
              acitivityImageContainer="h-[100px] w-[100px]"
              acitivityContainer="bg-transparent px-0 px-2"
              activityClass="text-cyan-300"
              acitvityDetailContainer="gap-1"
              detailsClass="text-[#ffbe6f]"
              progressBarClass="bg-[#ffbe6f]"
              stateClass="text-[#BF9DEA]"
              userClass="text-[#ffbe6f]"
              timeClass="text-green-300"
            />
          </div>
          
          <div className="md:w-[50%]" id="bio">
            <p className="font-jetbrain mb-4 text-2xl text-sky-200/95 md:hidden">
              bio
            </p>
            <div className=" text-sky-200/95 font-grotesk text-md md:text-xl md:ml-6 select-none font-bold flex-nowrap relative leading-[1.75rem] before:font-grotesk after:font-grotesk before:text-gray-500/50 after:text-gray-500/50 2xl:before:content-['Himan'] before:h-[300px] before:text-[150px] before:font-[800] before:-z-10 before:select-none before:absolute before:top-[-20px] before:left-[45%] webkit_text_stroke before:opacity-[0.35] 2xl:after:content-['shu.'] after:h-[300px] after:text-[150px] after:font-[800] after:-z-10 after:select-none after:absolute after:top-[80px] after:left-[77%] webkit_text_stroke_after after:opacity-[0.35]">
              Hey, I{"'"}m Himanshu I{"'"}m a{" "}
              <Tip name="23" tip="yes thats correct" /> year old full stack
              developer based in India. I{"'"}ve been coding since 2019 and started
              working professionally in{" "} <Tip name="Microsoft" tip="Future Ready Talent Internship" /> and now as a{" "}
              <Tip name="Software Developer" tip="Blowtrumpet" /> where I build scalable products for{" "}
              <Tip name="AdTech" tip="gamified in-stream sponsorships" />. Over time, I{"'"}ve engineered{" "} <Tip name="AI Bots" tip="Trackie Expense Tracker" /> ,{" "}<Tip name="Overlays" tip="real-time streaming widgets" /> , and
              fullstack platforms used by real users. I also{" "}
              <Tip name="love" tip="<3" /> contributing to open source, sharing
              knowledge, and giving back to the community.
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
