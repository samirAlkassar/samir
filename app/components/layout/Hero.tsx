"use client";

import { Bike, Brush, Cake, FileDown, Gamepad2, Github, Linkedin, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import samirImg from "../../../public/images/samir-hero.webp";
import { motion } from "framer-motion";
import { Calistoga } from "next/font/google";
import BlurText from "@/app/components/ui/BlurText";
import Magnetic from "@/app/components/ui/Magnetic";
import { twMerge } from "tailwind-merge";

const calistoga = Calistoga({
  subsets: ["latin"],
  weight: "400",
});

const links = [
  { icon: Linkedin, label: "LinkedIn", link: "https://www.linkedin.com/in/samir-elkassar-17a3a523a/", external: true },
  { icon: Github, label: "GitHub", link: "https://github.com/samirAlkassar", external: true },
  { icon: Mail, label: "Email", link: "mailto:samir.alkcar@gmail.com", external: false },
];

const facts = [
  { icon: Cake, label: "26 years old", spot: "-top-1 -left-8 -rotate-6" },
  { icon: Brush, label: "Artist", spot: "top-1/3 -right-10 rotate-6" },
  { icon: Gamepad2, label: "Video games", spot: "top-2 -right-4 rotate-3" },
  { icon: Bike, label: "Cycling", spot: "-bottom-2 right-3 rotate-3" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const Hero = () => {
  return (
    <section id="home" className="relative">
      <div className="max-w-3xl mx-auto md:min-h-[60vh] flex flex-col md:flex-row items-start md:items-center justify-between gap-10 py-8 md:py-10 px-6 sm:px-4 relative z-10">
        <div className="flex-1 min-w-0">
          <BlurText
            as="h1"
            text="Samir Elkasar"
            delay={80}
            animateBy="words"
            direction="top"
            className={`text-5xl md:text-7xl leading-[1.05] text-foreground ${calistoga.className}`}
          />

          <motion.h2 {...fadeUp(0.25)} className="text-xl md:text-2xl font-semibold mt-4">
            Full Stack Engineer
            <span className="font-medium text-foreground/60">, frontend focused</span>
          </motion.h2>

          <motion.p {...fadeUp(0.35)} className="text-base md:text-lg max-w-md mt-3 text-foreground/80 leading-relaxed">
            I build polished React frontends and the Spring Boot services behind them.
          </motion.p>

          <motion.div {...fadeUp(0.45)} className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8">
            <div className="flex items-center gap-4">
              <Magnetic>
                <a
                  href="/resume/Samir_Elkassar_Resume_2027.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-base">
                  <span>Resume</span>
                  <FileDown size={18} />
                </a>
              </Magnetic>

              <div className="flex gap-2">
                {links.map(({ icon: Icon, label, link, external }) => (
                  <Magnetic key={label}>
                    <a
                      href={link}
                      aria-label={label}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="btn-secondary h-10 w-10 rounded-full p-0">
                      <Icon size={18} />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </div>

            <span className="flex items-center gap-1.5 text-sm font-medium text-foreground/60">
              <MapPin size={16} />
              Egypt · Remote
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="relative group shrink-0 self-center md:self-auto">
          <div className="relative transition-transform duration-300 ease-out group-hover:scale-90 group-hover:-rotate-2 group-hover:translate-x-4">
            <div className="absolute inset-0 rounded-2xl bg-(--btn-silhouette) translate-x-2.5 translate-y-2.5 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />

            <div className="relative aspect-5/6 w-52 md:w-72 overflow-hidden rounded-2xl border-3 border-(--btn-silhouette) bg-(--btn-hover) dark:bg-[#7fb8a1]">
              <Image
                src={samirImg}
                alt="Portrait of Samir Elkasar"
                placeholder="blur"
                fill
                priority
                sizes="(min-width: 768px) 288px, 208px"
                className="object-cover"
              />
            </div>
          </div>

          <ul className="hidden md:block pointer-events-none" aria-label="A bit about me">
            {facts.map(({ icon: Icon, label, spot }, i) => (
              <li
                key={label}
                style={{ transitionDelay: `${i * 80}ms` }}
                className={twMerge(
                  "absolute z-20 flex items-center translate-x-4 gap-1.5 whitespace-nowrap px-2.5 py-1 rounded-md border-2 border-(--btn-silhouette) bg-(--btn-face) text-(--btn-text) text-sm font-bold shadow-[2px_2px_0_0_var(--btn-silhouette)]",
                  "opacity-0 scale-50 translate-y-2 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 transition-all duration-300 ease-out",
                  spot
                )}>
                <Icon size={14} />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
