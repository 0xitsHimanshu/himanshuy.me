import { Tip } from "./ui/tip";
import { SectionWrapper } from "./section-wrapper";
import { Experience as experienceType } from "@/lib/types";
import { Work } from "./work";

const experience: experienceType[] = [
  {
    title: "Software Developer",
    company: "Blowtrumpet",
    tip: "Currently Working Here",
    startDate: "Oct 2024",
    endDate: "Present",
    location: "South Delhi, India",
    description: [
      `Led development of Tejaki, a gamified programmatic advertising platform connecting brands with streamers for automated in-stream sponsorships.`,
      `Architected a monorepo using Turborepo and npm, managing separate workspaces for frontend (Next.js) and Backend (Nest.js) services.`,
      `Integrated Twitch & Youtube APIs for OAuth-based streamer login, streaming stats, and audience analytics, enabling automated and targeted campaign delivery.`,
      `Designed and deployed a real-time overlay system supporting videos, gifs, animations and interactive widgets in live stream with sub-100ms latency.`,
      `Reduced infrastructure cost by 30% through Dockerized microservices deployed with nginx reverse proxy and CI/CD Pipelines.`,
      `Conducted deep research into global in-stream advertising platforms, industry standards, and compliance requirements, using findings to guide product design and technical decisions.`,
      `Collaborated across functions to define product roadmap, feature prioritization, and scaling strategies, aligning technical execution with business goals.`,
    ],
    lang: [
      "TypeScript",
      "Next.js",
      "Nest.js",
      "Node.js",
      "Docker",
      "Nginx",
      "Turborepo",
      "Twitch API",
      "YouTube API",
      "OAuth",
      "Microservices",
      "CI/CD",
    ],
  },
  {
    title: "Freelance Fullstack Developer",
    company: "Client Based",
    tip: "100% Client Satisfaction",
    startDate: "Feb 2024",
    endDate: "Sep 2024",
    location: "Remote, India",
    description: [
      `Spearheaded the development and launch of Fullstack websites, driving a 30% increase in client engagement by managing end-to-end development from UI/UX to Backend API and user authentication.`,
      `Accelerated page load time by 40% by refining React.js components and optimizing server-side operations with Node.js and Express.js.`,
      `Delivered 3+ client projects within tight deadlines, achieving a 100% satisfaction rate and bolstering repeat business.`,
    ],
    lang: [
      "React.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "JavaScript",
      "RESTful API",
      "UI/UX Design",
      "Authentication",
      "Database Design",
    ],
  },
  {
    title: "Future Ready Talent Intern",
    company: "Microsoft",
    tip: "Azure AI Certified",
    startDate: "Nov 2023",
    endDate: "Jan 2024",
    location: "Remote, India",
    description: [
      `Architected a web platform integrated with Azure services, improving chatbot deployment speed by 25% and reducing storage expense by 15% with advanced blob storage.`,
      `Earned the Azure AI fundamentals certification, showcasing proficiency in deploying AI models in cloud environments and enhancing the internship program by 50%.`,
      `Enhanced user engagement by 20% through the integration of GenAI-powered chatbot, enriching the interactive capabilities of the platform.`,
    ],
    lang: [
      "Azure",
      "Azure AI",
      "Blob Storage",
      "GenAI",
      "Chatbot Development",
      "Cloud Computing",
      "AI/ML",
      "JavaScript",
      "Python",
    ],
  },
  // {
  //   title: "Open Source Contributor",
  //   company: "Various Repositories",
  //   tip: "Community Impact",
  //   startDate: "Jan 2023",
  //   endDate: "Present",
  //   location: "Remote",
  //   description: [
  //     `Contributed to 5+ open source repositories across different technologies, improving code quality and adding new features.`,
  //     `Awarded $550+ in bounties for enhancing video players, adding thumbnail previews, and fixing critical bugs in ed-tech platforms serving 10k+ students.`,
  //     `Successfully completed IIT-Kharagpur open-source competition by merging 2 PRs into university projects.`,
  //     `Maintained and contributed to popular libraries in React, Node.js, and TypeScript ecosystems, helping thousands of developers.`,
  //     `Collaborated with international teams on projects ranging from developer tools to educational platforms.`,
  //   ],
  //   lang: [
  //     "JavaScript",
  //     "TypeScript",
  //     "React",
  //     "Node.js",
  //     "Python",
  //     "Git",
  //     "GitHub Actions",
  //     "Open Source",
  //     "Code Review",
  //     "Documentation",
  //   ],
  // },
];
export const Experience = () => {
  return (
    <SectionWrapper>
      <div
        className="mt-8 flex justify-center items-center flex-col md:py-8"
        id="work"
      >
        <div className="text-sky-200/95 text-3xl md:text-8xl font-bold font-grotesk md:before:content-['<>'] before:h-[300px] before:text-[250px] before:text-gray-500/50 before:font-[700] before:-z-10  before:select-none before:translate-x-[-280%] before:translate-y-[-10%] webkit_text_stroke before:opacity-[0.25] before:tracking-[-.1em] before:absolute text-[65px] md:text-[96px] text-text_primary relative" />
        <div className="text-sky-200/95 text-3xl md:text-8xl font-bold font-grotesk 2xl:before:content-['&&'] before:h-[300px] before:text-[250px] before:text-gray-500/50 before:font-[700] before:-z-10  before:select-none before:translate-x-[180%] before:translate-y-[-10%] webkit_text_stroke before:opacity-[0.25] before:tracking-[-.1em] before:absolute text-[65px] md:text-[96px] text-text_primary absolute" />

        <Tip tip="there's more trust me" className="self-center">
          <h1 className="font-jetbrain text-center text-5xl mb-16">
            {/* <span className=" text-green-300">code</span>
            <span className="text-foreground">:</span> */}
            <span className=" text-cyan-300">work</span>
          </h1>
        </Tip>
        <div className="w-full flex justify-center items-center flex-col">
          <>
            {experience.map((exp, index) => {
              return <Work key={index} {...exp} />;
            })}
          </>
        </div>
      </div>
    </SectionWrapper>
  );
};
