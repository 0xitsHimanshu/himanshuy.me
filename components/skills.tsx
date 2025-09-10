import { Javascript } from "@/assests/logos/javascript";
import { SectionWrapper } from "./section-wrapper";
import { Tip } from "./ui/tip";
import { React as ReactIcon } from "@/assests/logos/react";
import { Python } from "@/assests/logos/python";
import { Typescript } from "@/assests/logos/typescript";
import { Bash } from "@/assests/logos/bash";
import { Express } from "@/assests/logos/express";
import React from "react";
import { Java } from "@/assests/logos/java";
import { Next } from "@/assests/logos/next";
import { Aws } from "@/assests/logos/aws";
import { Kubernetes } from "@/assests/logos/kubernetes";
import { Azure } from "@/assests/logos/azure";
import { Docker } from "@/assests/logos/docker";
import { Git } from "@/assests/logos/git";
import { Mongodb } from "@/assests/logos/mongodb";
import { Postgressql } from "@/assests/logos/postgressql";
import { Redis } from "@/assests/logos/redis";
import { SkillCard } from "./skill-card";
import { Nodejs } from "@/assests/logos/nodejs";
import { Tailwind } from "@/assests/logos/tailwind";
import { Cpp } from "@/assests/logos/cpp";
import { Nest } from "@/assests/logos/nest";
import { GCP } from "@/assests/logos/gcp";
import { Pandas } from "@/assests/logos/pandas";
import { NumPy } from "@/assests/logos/numpy";
import { SocketIO } from "@/assests/logos/socketio";
import { Unity3D } from "@/assests/logos/unity3d";
import { Firebase } from "@/assests/logos/firebase";
import { Nginx } from "@/assests/logos/nginx";
import { Prisma } from "@/assests/logos/prisma";
import { Stripe } from "@/assests/logos/stripe";
import { Zod } from "@/assests/logos/zod";
import { CI_CD } from "@/assests/logos/cicd";
import { GithubActions } from "@/assests/logos/githubaction";
import { Bun } from "@/assests/logos/bun";
import { RabbitMq } from "@/assests/logos/rabbitmq";


type skillType = {
  name: string;
  logo: React.ReactNode;
};

// Reverse Pyramid Structure - All skills organized in decreasing rows
const pyramidRows = [
  // Row 1 - 7 items (widest) - reduced from 8
  [
    { name: "JavaScript", logo: <Javascript /> },
    { name: "TypeScript", logo: <Typescript /> },
    { name: "Python", logo: <Python /> },
    { name: "React", logo: <ReactIcon /> },
    { name: "Next.js", logo: <Next /> },
    { name: "Node.js", logo: <Nodejs /> },
    { name: "AWS", logo: <Aws /> },
  ],
  // Row 2 - 6 items - reduced from 7
  [
    { name: "Express", logo: <Express /> },
    { name: "Java", logo: <Java /> },
    { name: "Azure", logo: <Azure /> },
    { name: "Docker", logo: <Docker /> },
    { name: "PostgreSQL", logo: <Postgressql /> },
    { name: "MongoDB", logo: <Mongodb /> },
  ],
  // Row 3 - 5 items - reduced from 6
  [
    { name: "C/C++", logo: <Cpp /> },
    { name: "Nest.js", logo: <Nest /> },
    { name: "Tailwind", logo: <Tailwind /> },
    { name: "GCP", logo: <GCP /> },
    { name: "Kubernetes", logo: <Kubernetes /> },
  ],
  // Row 4 - 4 items - reduced from 5
  [
    { name: "Git", logo: <Git /> },
    { name: "Redis", logo: <Redis /> },
    { name: "Unity3D", logo: <Unity3D /> },
    { name: "Firebase", logo: <Firebase /> },
  ],
  // Row 5 - 3 items - reduced from 4
  [
    { name: "Prisma", logo: <Prisma /> },
    { name: "Stripe API", logo: <Stripe /> },
    { name: "CI/CD", logo: <CI_CD />},
  ],
  // Row 6 - 2 items (new skills added here)
  [
    { name: "GitHub Actions", logo: <GithubActions /> },
    { name: "Bun", logo: <Bun /> },
  ],
  // Row 7 - 1 item (narrowest)
  [
    { name: "More", logo: "&" },
  ],
];
export const Skills = () => {
  // Color schemes for each row using new palette
  const rowColors = [
    "shadow-[6px_6px_0px_1px_#FF204E]", // Bright Pink
    "shadow-[6px_6px_0px_1px_#A0153E]", // Dark Pink
    "shadow-[6px_6px_0px_1px_#5D0E41]", // Purple
    "shadow-[6px_6px_0px_1px_#00224D]", // Navy
    "shadow-[6px_6px_0px_1px_#FF204E]", // Bright Pink (repeat)
    "shadow-[6px_6px_0px_1px_#A0153E]", // Dark Pink (repeat)
    "shadow-[6px_6px_0px_1px_#5D0E41]", // Purple (repeat)
  ];

  // Flatten all skills for mobile view
  const allSkills = pyramidRows.flat();

  return (
    <SectionWrapper>
      <div className="mt-8 flex justify-center items-center flex-col md:py-8 px-4">
        <Tip tip="there's more trust me" className="self-center">
          <h1 className="font-jetbrain text-center text-3xl md:text-5xl mb-8 md:mb-16">
            <span className=" text-cyan-300">skills</span>
          </h1>
        </Tip>
        
        {/* Desktop Pyramid Layout */}
        <div className="hidden md:flex flex-nowrap flex-col gap-6 justify-center items-center max-w-7xl">
          {pyramidRows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex flex-nowrap gap-3 justify-center items-center">
              {row.map((skill: skillType) => (
                <SkillCard
                  key={skill.name}
                  skill={skill.name}
                  logo={skill.logo}
                  contClass={`${rowColors[rowIndex]} min-w-[140px] max-w-[160px] px-3 py-2 whitespace-nowrap text-sm`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Mobile Grid Layout */}
        <div className="md:hidden flex flex-wrap gap-3 justify-center items-center max-w-sm">
          {allSkills.map((skill: skillType, index) => (
            <SkillCard
              key={skill.name}
              skill={skill.name}
              logo={skill.logo}
              contClass={`${rowColors[index % rowColors.length]} min-w-[100px] max-w-[120px] px-2 py-1 whitespace-nowrap text-xs`}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
