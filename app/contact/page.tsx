"use client";

import { useEffect, useRef } from "react";
import { Github, Linkedin, Mail, SendHorizonal } from "lucide-react";
import { Calistoga } from "next/font/google";
import { useForm, ValidationError } from '@formspree/react';
import Toast from "../components/ui/Toast";
import Magnetic from "@/app/components/ui/Magnetic";
import BlurText from "@/app/components/ui/BlurText";

const calistoga = Calistoga({
  subsets: ["latin"],
  weight: "400",
});

const EMAIL = "samir.alkcar@gmail.com";

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/samir-elkassar-17a3a523a/" },
  { icon: Github, label: "GitHub", href: "https://github.com/samirAlkassar" },
];

const labelClass = "block mb-1.5 text-sm font-semibold";
const fieldClass = "w-full rounded-md border-2 border-(--btn-silhouette) bg-background px-4 py-2.5 text-foreground placeholder:text-foreground/40 outline-none transition-colors duration-150 focus:border-(--btn-hover)";
const errorClass = "mt-1.5 text-sm text-destructive";

const Contact = () => {
  const [state, handleSubmit] = useForm("xlddawva");
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the form once Formspree confirms the message was sent.
  useEffect(() => {
    if (state.succeeded) formRef.current?.reset();
  }, [state.succeeded]);

  return (
    <section id="contact">
      <div className="max-w-3xl mx-auto py-10 px-6 sm:px-4">
        <BlurText
          as="h1"
          text="Contact Me"
          delay={100}
          animateBy="words"
          direction="top"
          className={`text-4xl ${calistoga.className}`}
        />
        <p className="mt-3 max-w-md text-foreground/80 leading-relaxed">
          Career opportunities, feedback about the site, or just saying hello.
        </p>

        <div className="relative mt-8">
          <div className="absolute inset-0 rounded-xl bg-(--btn-silhouette) translate-x-1.5 translate-y-1.5" />

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="relative flex flex-col gap-5 rounded-xl border-3 border-(--btn-silhouette) bg-card p-5 md:p-6">
            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex-1">
                <label htmlFor="name" className={labelClass}>Name</label>
                <input type="text" id="name" name="name" placeholder="Your name" autoComplete="name" className={fieldClass} />
              </div>
              <div className="flex-1">
                <label htmlFor="email" className={labelClass}>Email</label>
                <input id="email" type="email" name="email" required placeholder="you@example.com" autoComplete="email" className={fieldClass} />
                <ValidationError prefix="Email" field="email" errors={state.errors} className={errorClass} />
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>Message</label>
              <textarea
                rows={5}
                id="message"
                name="message"
                required
                placeholder="Leave feedback about the site, career opportunities or just say hello."
                className={`${fieldClass} resize-y`} />
              <ValidationError prefix="Message" field="message" errors={state.errors} className={errorClass} />
            </div>

            <button
              type="submit"
              disabled={state.submitting}
              className="btn-primary w-full text-base disabled:opacity-60 disabled:cursor-not-allowed">
              <span>{state.submitting ? "Sending…" : "Send Message"}</span>
              <SendHorizonal size={18} />
            </button>
          </form>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm font-medium text-foreground/70">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 font-semibold text-foreground underline-offset-4 decoration-2 decoration-(--btn-hover) hover:underline">
            <Mail size={16} className="shrink-0" />
            {EMAIL}
          </a>

          <div className="flex gap-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary h-9 w-9 rounded-full p-0">
                  <Icon size={16} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {state.succeeded && <Toast message="Message sent successfully" />}
      </div>
    </section>
  )
}

export default Contact;
