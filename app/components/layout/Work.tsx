"use client";

import { Calistoga } from "next/font/google";
import BlurText from "@/app/components/ui/BlurText";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";

const calistoga = Calistoga({
    subsets: ["latin"],
    weight: "400",
});

type Experience = {
    company: string;
    role: string;
    period: string;
    current?: boolean;
    meta?: string;
    description: string;
    tags: string[];
};

const experiences: Experience[] = [
    {
        company: "Damashqi Digital Solutions",
        role: "Full Stack Developer",
        period: "Mar 2025 – Present",
        current: true,
        meta: "Full-time · Remote",
        description: "Building full stack features end to end, from React interfaces powered by TanStack Query and i18n to Spring Boot services backed by SQL databases, with Liquibase-managed schemas, Jest-tested frontends, and Dockerized deployments.",
        tags: ["React", "TanStack Query", "i18n", "Jest", "Java", "Spring Boot", "Maven", "Liquibase", "SQL", "Docker"]
    },
    {
        company: "Zydx",
        role: "Frontend Developer",
        period: "Aug 2025",
        description: "Building modern web applications with a focus on performance and user experience. Collaborating with cross-functional teams to deliver scalable solutions.",
        tags: ["React", "Next.js", "TypeScript", "Tailwind"]
    }
];

const Work = () => {
    return (
        <section id="experience" className="relative">
            <div className="max-w-3xl mx-auto py-8 px-6 sm:px-4">
                <BlurText
                    as="h2"
                    text="Experience"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className={`text-3xl ${calistoga.className}`} />

                <ol className="mt-8 flex flex-col gap-8">
                    {experiences.map((exp, index) => (
                        <motion.li
                            key={exp.company}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            className="relative group">
                            {/* Offset silhouette, same language as .btn-primary */}
                            <div className="absolute inset-0 rounded-xl bg-(--btn-silhouette) translate-x-1.5 translate-y-1.5" />

                            <article className="relative rounded-xl border-3 border-(--btn-silhouette) bg-card p-5 md:p-6 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                                <header className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <h3 className={`text-2xl leading-tight ${calistoga.className}`}>
                                            {exp.company}
                                        </h3>
                                        <p className="mt-1 font-semibold text-foreground">
                                            {exp.role}
                                            {exp.meta && (
                                                <span className="font-medium text-foreground/60"> · {exp.meta}</span>
                                            )}
                                        </p>
                                    </div>

                                    <span
                                        className={twMerge(
                                            "self-start shrink-0 whitespace-nowrap rounded-full border-2 border-(--btn-silhouette) px-3 py-0.5 text-xs md:text-sm font-semibold text-(--btn-text)",
                                            exp.current ? "bg-(--btn-hover)" : "bg-(--btn-face)"
                                        )}>
                                        {exp.period}
                                    </span>
                                </header>

                                <p className="mt-4 text-foreground/80 leading-relaxed">
                                    {exp.description}
                                </p>

                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {exp.tags.map((tag) => (
                                        <li
                                            key={tag}
                                            className="text-[0.75rem] font-bold uppercase tracking-wider px-2 py-1 rounded-sm border-2 border-(--btn-silhouette) bg-(--btn-face) text-(--btn-text)">
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default Work;
