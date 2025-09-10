import { Project } from "@/lib/types";

const Projects: Project[] = [
  {
    title: "Trackie",
    tip: "Expense Tracker Bot",
    description: "AI-powered expense tracker with 80% OCR accuracy, adopted by 35+ users. Automated reports saving 3 hours monthly per user.",
    lang: [
      "Python",
      "Flask",
      "MongoDB",
      "OpenCV",
      "Docker",
    ],
    github: `${process.env.NEXT_PUBLIC_TRACKIE_GITHUB}`,
    link: `${process.env.NEXT_PUBLIC_TRACKIE_LINK}`,
  },
  {
    title: "The Blog",
    tip: "Fullstack Application",
    description:
      "Fullstack blog platform supporting 1000+ users with 15% monthly retention increase. Optimized backend boosting response times by 20%.",
    lang: ["React.js", "Firebase", "MongoDB", "Express.js", "Node.js"],
    github: `${process.env.NEXT_PUBLIC_BLOG_GITHUB}`,
    link: `${process.env.NEXT_PUBLIC_BLOG_LINK}`,
  },
  {
    title: "Personal Portfolio",
    tip: "Professional Portfolio",
    description: "High-performance portfolio with 90+ Lighthouse score, achieving 50% increase in freelance inquiries within first month.",
    lang: ["Next.js", "ShadcnUI", "Tailwind CSS", "Vercel"],
    github: `${process.env.NEXT_PUBLIC_PORTFOLIO_GITHUB}`,
    link: `${process.env.NEXT_PUBLIC_WEBSITE_URL}`,
  },
];

export default Projects;
