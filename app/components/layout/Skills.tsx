"use client";

import { SiReact, SiNextdotjs, SiSpringboot, SiApachemaven, SiDocker, SiGit, SiGithub, SiFigma, SiClaude } from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { Calistoga } from "next/font/google";
import BlurText from "@/app/components/ui/BlurText";
import { motion, Variants } from "framer-motion";
import { twMerge } from "tailwind-merge";
import type { IconType } from "react-icons";

const calistoga = Calistoga({
  subsets: ["latin"],
  weight: "400",
});

type Skill = {
  name: string;
  icon: IconType;
  color: string;
  tags: string[];
};

const skills: Skill[] = [
  { name: "React", icon: SiReact, color: "from-sky-400/25", tags: ["Hooks", "TanStack Query", "i18n"] },
  { name: "Next.js", icon: SiNextdotjs, color: "from-slate-400/25", tags: ["SSR", "SEO"] },
  { name: "Java", icon: FaJava, color: "from-orange-500/25", tags: ["OOP", "Backend"] },
  { name: "Spring Boot", icon: SiSpringboot, color: "from-green-500/25", tags: ["REST APIs", "Liquibase"] },
  { name: "Maven", icon: SiApachemaven, color: "from-rose-500/25", tags: ["Builds", "Dependencies"] },
  { name: "Docker", icon: SiDocker, color: "from-blue-500/25", tags: ["Containers", "Images"] },
  { name: "Git", icon: SiGit, color: "from-orange-600/25", tags: ["Branching", "Version control"] },
  { name: "GitHub", icon: SiGithub, color: "from-violet-400/25", tags: ["Pull requests", "Code review"] },
  { name: "Figma", icon: SiFigma, color: "from-purple-500/25", tags: ["UI/UX", "Prototyping"] },
  { name: "Agentic Coding", icon: SiClaude, color: "from-amber-600/25", tags: ["Claude", "AI agents"] },
];

// Where each floating tag lands around its card, by tag order.
// Corners keep them clear of the card's own label.
const tagSpots = [
  "-top-4 -left-4 -rotate-6",
  "-top-5 -right-3 rotate-3",
  "-bottom-4 -right-5 rotate-6",
];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: (i % 5) * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  }),
};

const Skills = () => {
  return (
    <section id="skills" className="relative overflow-hidden md:overflow-visible">
      <div className="max-w-3xl mx-auto py-8 px-6 sm:px-4">
        <BlurText
          as="h2"
          text="Skills"
          delay={100}
          animateBy="words"
          direction="top"
          className={`text-3xl ${calistoga.className}`}
        />

        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-5 mt-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.li
                key={skill.name}
                custom={index}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="relative group cursor-default hover:z-20">
                {/* Offset silhouette, same language as .btn-primary */}
                <div className="absolute inset-0 rounded-xl bg-(--btn-silhouette) translate-x-1.5 translate-y-1.5" />

                <div className="relative h-full flex flex-col items-center justify-center gap-3 px-3 py-5 text-center rounded-xl border-3 border-(--btn-silhouette) bg-card transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                  <div className={`flex items-center justify-center h-12 w-12 rounded-lg bg-linear-to-br ${skill.color} to-transparent border-2 border-(--btn-silhouette) transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}>
                    <Icon size={24} className="text-foreground" />
                  </div>

                  <span className="text-sm font-semibold leading-tight text-foreground">
                    {skill.name}
                  </span>

                  {/* Floating tags on hover (desktop only) */}
                  <div className="hidden md:block pointer-events-none" aria-hidden="true">
                    {skill.tags.slice(0, tagSpots.length).map((tag, i) => (
                      <span
                        key={tag}
                        style={{ transitionDelay: `${i * 100}ms` }}
                        className={twMerge(
                          "absolute whitespace-nowrap px-2 py-0.5 rounded-sm border-2 border-(--btn-silhouette) bg-(--btn-face) text-(--btn-text) text-[0.7rem] font-bold shadow-[2px_2px_0_0_var(--btn-silhouette)]",
                          "opacity-0 scale-50 translate-y-2 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 transition-all duration-300 ease-out",
                          tagSpots[i]
                        )}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
