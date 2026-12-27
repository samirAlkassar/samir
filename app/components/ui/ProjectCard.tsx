"use client";

import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

export type Project = {
    title: string;
    description: string;
    image: string;
    tags: string[];
    theme?: string;
    live: string;
    github: string;
};

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
    return (
        <motion.li
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (index % 2) * 0.1, ease: "easeOut" }}
            className="relative group h-full">
            {/* Offset silhouette, same language as .btn-primary */}
            <div className="absolute inset-0 rounded-xl bg-(--btn-silhouette) translate-x-1.5 translate-y-1.5" />

            <article className="relative h-full flex flex-col overflow-hidden rounded-xl border-3 border-(--btn-silhouette) bg-card transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live site`}
                    className={twMerge(
                        "block p-3 border-b-3 border-(--btn-silhouette)",
                        project.theme ?? "bg-green-400"
                    )}>
                    <div className="relative aspect-16/10 overflow-hidden rounded-md border-2 border-(--btn-silhouette)">
                        <Image
                            src={project.image}
                            alt={`${project.title} screenshot`}
                            fill
                            sizes="(min-width: 768px) 340px, 100vw"
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    </div>
                </a>

                <div className="flex flex-1 flex-col p-4 md:p-5">
                    <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
                    <p className="mt-1.5 text-sm text-foreground/80 leading-relaxed line-clamp-3">{project.description}</p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                            <li
                                key={tag}
                                className="text-[0.65rem] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm border-2 border-(--btn-silhouette) bg-(--btn-face) text-(--btn-text)">
                                {tag}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-auto pt-5 flex gap-3">
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary px-3 py-1.5 text-sm">
                            <span>Live</span>
                            <ExternalLink size={14} />
                        </a>
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary rounded-md px-3 py-1.5 text-sm font-medium">
                            <span>GitHub</span>
                            <Github size={14} />
                        </a>
                    </div>
                </div>
            </article>
        </motion.li>
    );
};

export default ProjectCard;
