"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Calistoga } from "next/font/google";
import BlurText from "@/app/components/ui/BlurText";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { twMerge } from "tailwind-merge";

const calistoga = Calistoga({
    subsets: ["latin"],
    weight: "400",
});

const BEST_PROJ = {
    title: "Ezz-Eldeen",
    description: "A fully responsive e-commerce web application built for a local business, featuring dynamic product listings, a clean and intuitive user interface, and smooth user interactions across all devices.",
    image: "/images/Ezz-eldeen-home.png",
    tags: ["Next.js", "Typescript", "TailwindCSS", "Node.js", "MongoDB", "Framer Motion", "Next-intl"],
    live: "https://ezz-eldeen.vercel.app/",
    github: "https://github.com/samirAlkassar/Ezz-Eldeen"
};

const BestProject = () => {
    const { ref, inView } = useInView({
        threshold: 0.6,
        triggerOnce: true
    });

    return (
        <section id="best-project" className="relative py-8">
            <div className="max-w-3xl mx-auto px-6 sm:px-4 relative z-10">
                <BlurText
                    as="h2"
                    text="Featured Project"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className={`text-3xl ${calistoga.className}`}
                />

                <div className="relative mt-8">
                    {/* Glow pulse when the card comes into view */}
                    {inView &&
                        <div className="bg-primary/80 blur-3xl animate-image-glow absolute inset-0 rounded-xl opacity-0" />
                    }

                    <motion.div
                        ref={ref}
                        initial={{ filter: "blur(2px)" }}
                        whileInView={{ filter: "blur(0px)" }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, ease: "easeIn" }}
                        className={twMerge(
                            "relative group",
                            inView ? "animate-image-rotate" : "rotate-x-40",
                        )}>
                        {/* Offset silhouette, same language as .btn-primary */}
                        <div className="absolute inset-0 rounded-xl bg-(--btn-silhouette) translate-x-2 translate-y-2" />

                        <article className="relative overflow-hidden rounded-xl border-3 border-(--btn-silhouette) bg-card">
                            <a
                                href={BEST_PROJ.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${BEST_PROJ.title} live site`}
                                className="block relative aspect-video overflow-hidden border-b-3 border-(--btn-silhouette)">
                                <Image
                                    src={BEST_PROJ.image}
                                    alt={`${BEST_PROJ.title} home page`}
                                    fill
                                    sizes="(min-width: 768px) 736px, 100vw"
                                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                            </a>

                            <div className="p-5 md:p-6">
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
                                    <div className="min-w-0">
                                        <h3 className={`text-3xl leading-tight ${calistoga.className}`}>{BEST_PROJ.title}</h3>
                                        <p className="mt-2 max-w-md text-foreground/80 leading-relaxed">{BEST_PROJ.description}</p>
                                    </div>

                                    <div className="flex gap-3 shrink-0">
                                        <a
                                            href={BEST_PROJ.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-primary text-base">
                                            <span>Live Demo</span>
                                            <ExternalLink size={16} />
                                        </a>
                                        <a
                                            href={BEST_PROJ.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-secondary rounded-md px-4 py-2 text-base font-medium">
                                            <span>GitHub</span>
                                            <Github size={16} />
                                        </a>
                                    </div>
                                </div>

                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {BEST_PROJ.tags.map((tag) => (
                                        <li
                                            key={tag}
                                            className="text-[0.75rem] font-bold uppercase tracking-wider px-2 py-1 rounded-sm border-2 border-(--btn-silhouette) bg-(--btn-face) text-(--btn-text)">
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BestProject;
