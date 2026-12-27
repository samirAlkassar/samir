"use client";

import projects from "../constants/projects.json";
import { Calistoga } from "next/font/google";
import BlurText from "@/app/components/ui/BlurText";
import ProjectCard from "../components/ui/ProjectCard";

const calistoga = Calistoga({
  subsets: ["latin"],
  weight: "400",
});

const Projects = () => {
  return (
    <section id="projects">
      <div className="max-w-3xl mx-auto py-10 px-6 sm:px-4">
        <BlurText
          as="h1"
          text="Projects"
          delay={100}
          animateBy="words"
          direction="top"
          className={`text-4xl ${calistoga.className}`}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
