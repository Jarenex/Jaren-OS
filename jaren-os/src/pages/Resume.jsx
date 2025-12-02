import React from "react";
import { motion } from "framer-motion";
import resumePDF from "../assets/Resume_JL.pdf";

const Resume = () => {
  return (
    <section className="bg-[var(--bg-color)] text-[var(--text-color)] px-6 py-24">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.6em] text-[var(--accent-color)]">documents</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-black"
            style={{ fontFamily: "satoshi-black" }}
          >
            EXPLORE AND 
            LEARN MORE ABOUT MY JOURNEY
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-[var(--text-muted)]"
          >
            My resume showcases my journey as a BSIT student at Cordova Public College that demonstrate my
            technical skills, design thinking, and ability to bring concepts to life. It includes detailed technical
            achievements, and insights into my development process.
          </motion.p>
          <div className="grid gap-4">
            {[
              { label: "Toolkit", value: "· React · Figma · Next.js · Git" },
              { label: "Available", value: " · Open for Freelance · Currently Studying" },
            ].map((info) => (
              <div key={info.label} className="rounded-2xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.03)] p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-subtle)]">{info.label}</p>
                <p className="text-lg font-semibold mt-1">{info.value}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-[36px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.04)] p-10 space-y-6 shadow-[0_25px_70px_rgba(0,0,0,0.45)]"
        >
          <div className="space-y-1">
            
            <p className="text-3xl font-semibold">Jaren Lei Acedo</p>
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            A brief overview of my academic journey, technical projects, and professional experience. Discover how I've
            applied my BSIT knowledge to create real-world solutions and continue growing as a developer.
          </p>
          <a
            href={resumePDF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center rounded-full bg-[var(--primary-color)] px-8 py-4 text-[var(--primary-foreground)] font-bold shadow-[0_20px_55px_rgba(255,20,147,0.4)] hover:-translate-y-0.5 transition"
          >
            View Resume →
          </a>
          <div className="grid gap-3 text-sm text-[var(--text-muted)]">
            {[
              "Timeline from research to launch",
              "Component guidelines + tokens",
              "Links to GitHub repos and live previews",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-color)]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
