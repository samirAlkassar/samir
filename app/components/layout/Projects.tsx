"use client";

import { ArrowRight } from "lucide-react";
import { Calistoga } from "next/font/google";
import Link from "next/link";
import projects from "../../constants/projects.json";
import BlurText from "@/app/components/ui/BlurText";
import ProjectCard from "../ui/ProjectCard";

const calistoga = Calistoga({
  subsets: ["latin"],
  weight: "400",
});

const Projects = () => {
  return (
    <section id="projects">
      <div className="max-w-3xl mx-auto py-8 px-6 sm:px-4">
        <div className="flex items-center justify-between gap-4">
          <BlurText
            as="h2"
            text="Projects"
            delay={100}
            animateBy="words"
            direction="top"
            className={`text-3xl ${calistoga.className}`}
          />
          <Link href="/projects" className="btn-secondary rounded-md px-3 py-1.5 text-sm font-medium">
            <span>All projects</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {projects.slice(0, 4).map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
