import React from "react";
import { Link } from "react-router-dom";
import profileImg from "../assets/logoBP.png";
import { TypeAnimation } from "react-type-animation";
import { FaLaptopCode } from "react-icons/fa";
import { MdStyle } from "react-icons/md";
import { TbComponents } from "react-icons/tb";
import { motion } from "framer-motion";

const studioFocus = [
  {
    icon: <FaLaptopCode className="text-3xl text-[#ff64d8]" />,
    title: "Experience Design",
    copy: "Immersive hero systems, story-driven sections, and purposeful hierarchy.",
  },
  {
    icon: <MdStyle className="text-3xl text-[#ffb1f4]" />,
    title: "Visual Systems",
    copy: "Design tokens + themeable components to keep rapid exploration tidy.",
  },
  {
    icon: <TbComponents className="text-3xl text-[#ff4d77]" />,
    title: "React ",
    copy: "Composable views with motion states, scroll choreography, and sensible data hooks.",
  },
];

const processPillars = [
  { label: "01", title: "Plot the vibe", copy: "Moodboards, references, and rough art direction that sets the tone." },
  { label: "02", title: "Map the flows", copy: "Wireflows + layout sketches to keep every scroll snap intentional." },
  { label: "03", title: "Craft the living UI", copy: "Responsive grids, gradients, tokens, and motion to finish the story." },
];

const LandingPage = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--bg-color)] text-[var(--text-color)]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-40 mix-blend-screen" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, rgba(255,20,147,0.3), transparent 40%), radial-gradient(circle at 80% 0%, rgba(138,43,226,0.25), transparent 35%)" }} />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 py-24 space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="grid lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-7 space-y-7">
              <p className="uppercase text-xs tracking-[0.6em] text-[var(--accent-color)]">studio of one</p>
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-black leading-[1.1]" style={{ fontFamily: "satoshi-black" }}>
                  Explore my portfolio and learn more about my journey.
                </h1>
                <div className="text-xl md:text-2xl text-[var(--accent-color)] font-semibold">
                  <TypeAnimation
                    sequence={[ "Hi I'm Jaren Lei", 1800, "BSIT 3A STUDENT", 1800, "STUDENT AT CORDOVA PUBLIC COLLEGE", 1800]}
                    speed={50}
                    repeat={Infinity}
                  />
                </div>
              </div>
              <p className="text-[var(--text-muted)] max-w-3xl">
                A third-year BSIT student crafting bespoke interfaces with a cinematic feel. I mix strong typography, responsive
                spacing, and animation cues to make each scroll feel choreographed.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Open to freelance", "Remote friendly", "React · Vite · Tailwind"].map((tag) => (
                  <span key={tag} className="px-4 py-2 rounded-full bg-[rgba(255,255,255,0.05)] border border-[var(--border-color)] text-sm text-[var(--text-muted)]">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Link
                  to="/projects"
                  className="w-full rounded-2xl px-6 py-4 flex flex-col gap-1 bg-[var(--primary-color)] text-[var(--primary-foreground)] shadow-[0_20px_60px_rgba(255,20,147,0.35)] transition hover:-translate-y-0.5"
                >
                  <span className="text-sm uppercase tracking-[0.4em]">latest</span>
                  <span className="text-2xl font-semibold">Dive into projects</span>
                </Link>
                <Link
                  to="/skills"
                  className="w-full rounded-2xl px-6 py-4 flex flex-col gap-1 border border-[var(--border-color)] hover:bg-white/5 transition"
                >
                  <span className="text-sm uppercase tracking-[0.4em] text-[var(--text-muted)]">toolkit</span>
                  <span className="text-2xl font-semibold text-[var(--text-color)]">See capabilities</span>
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[36px] border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
                <div className="absolute -top-6 -right-6 bg-[rgba(255,255,255,0.06)] border border-[var(--border-color)] rounded-2xl px-5 py-3 text-xs uppercase tracking-[0.4em] text-[var(--accent-color)]">
                  Availability: open
                </div>
                <div className="aspect-[4/5] rounded-[26px] border border-[var(--border-color)] overflow-hidden relative group">
                  <img src={profileImg} alt="John Mark Caya" className="w-full h-full object-cover scale-[1.02] group-hover:scale-105 transition" />
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[rgba(0,0,0,0.55)] border border-[rgba(255,255,255,0.15)] backdrop-blur px-5 py-4 text-sm">
                    <p className="text-[var(--text-subtle)] uppercase tracking-[0.4em] text-xs">currently building</p>
                    <p className="text-lg font-semibold text-[var(--text-color)] mt-1">Interactive case-study microsite</p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: "YRS", value: "3+" },
                    { label: "PROJECTS", value: "12" },
                    { label: "AVG RATING", value: "5★" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] py-4">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-[0.65rem] uppercase tracking-[0.4em] text-[var(--text-subtle)]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {studioFocus.map((focus, idx) => (
              <motion.div
                key={focus.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative rounded-[28px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.04)] p-6 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at top, rgba(255,20,147,0.2), transparent 65%)" }} />
                <div className="relative space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center">{focus.icon}</div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-muted)]">focus</p>
                    <h3 className="text-2xl font-semibold">{focus.title}</h3>
                  </div>
                  <p className="text-[var(--text-muted)]">{focus.copy}</p>
                  <span className="inline-flex items-center gap-2 text-sm text-[var(--accent-color)]">
                    Deep dive
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-alt)] text-[var(--text-color)] py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.5em] text-[var(--accent-color)]">process</p>
              <h2 className="text-4xl font-black" style={{ fontFamily: "satoshi-black" }}>
                A modular approach that keeps story, systems, and polish in sync.
              </h2>
              <p className="text-[var(--text-muted)]">
                Workshops happen live: FigJam for flow, Figma for rapid layout, and React Vite for breathing life into every
                section. Each engagement gets a mini design system to stay consistent.
              </p>
            </div>

            <div className="grid gap-5">
              {processPillars.map((pillar) => (
                <div key={pillar.label} className="rounded-[28px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.03)] p-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.5em] text-[var(--text-subtle)]">{pillar.label}</span>
                    <span className="text-[var(--accent-color)] text-sm">phase</span>
                  </div>
                  <h3 className="text-2xl font-semibold">{pillar.title}</h3>
                  <p className="text-[var(--text-muted)]">{pillar.copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[36px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.04)] p-8">
            <div className="grid lg:grid-cols-4 gap-6">
              {[
                { label: "Research", desc: "Surveys · desk research · competitor boards" },
                { label: "Art Direction", desc: "Typography stacks, palette, gradients, rhythm" },
                { label: "Development", desc: "React, Tailwind, Framer Motion, clean state" },
                { label: "Support", desc: "Documentation, Loom walkthroughs, clean handoff" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-2">
                  <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-subtle)]">{item.label}</p>
                  <p className="text-lg font-semibold">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LandingPage;
