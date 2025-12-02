import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiVite } from "react-icons/si";
import { CgWebsite } from "react-icons/cg";
import { RiPagesLine } from "react-icons/ri";
import { GrOptimize } from "react-icons/gr";
import { FaFilePdf } from "react-icons/fa";

const skillset = [
  { name: "React", detail: "Building dynamic interfaces with hooks, context, and component architecture", level: 0.92, accent: "from-[#ff1493] to-[#ff64d8]", icon: <FaReact /> },
  { name: "Figma", detail: "Designs with custom design systems", level: 0.9, accent: "from-[#ff64d8] to-[#ff89ff]", icon: <SiTailwindcss /> },
  { name: "JavaScript", detail: "Writing clean, modern code with ES6+ features and async patterns", level: 0.88, accent: "from-[#ff4d77] to-[#ff1493]", icon: <FaJs /> },
  { name: "HTML & CSS", detail: "Crafting semantic markup and fluid, accessible layouts", level: 0.95, accent: "from-[#ffa6ff] to-[#ff64d8]", icon: <FaHtml5 /> },
  { name: "Git / Versioning", detail: "Managing code with version control and collaborative workflows", level: 0.82, accent: "from-[#d066ff] to-[#ff1493]", icon: <FaGitAlt /> },
  { name: "Vite Tooling", detail: "Leveraging fast build tools for optimal development experience", level: 0.8, accent: "from-[#ff1493] to-[#7d0fff]", icon: <SiVite /> },
];

const services = [
  {
    icon: <CgWebsite className="text-3xl text-[#ff64d8]" />,
    title: "Brand Sites",
    description: "Art-directed marketing pages with scroll choreography.",
  },
  {
    icon: <RiPagesLine className="text-3xl text-[#ff89ff]" />,
    title: "Single Page Apps",
    description: "Reactive routing, state management, and polished flows.",
  },
  {
    icon: <GrOptimize className="text-3xl text-[#ff4d77]" />,
    title: "Site Refresh & Optimization",
    description: "Refine performance, accessibility, and visual cohesion.",
  },
  {
    icon: <FaFilePdf className="text-3xl text-[#ffb1f4]" />,
    title: "Resume & Case Studies",
    description: "Detailed look at my process and recent deliveries.",
    resume: true,
  },
];

const iconGrid = [
  { icon: <FaHtml5 className="text-3xl text-[#ff64d8]" />, label: "HTML" },
  { icon: <FaCss3Alt className="text-3xl text-[#ff89ff]" />, label: "CSS" },
  { icon: <FaJs className="text-3xl text-[#ff4d77]" />, label: "JS" },
  { icon: <FaReact className="text-3xl text-[#b26bff]" />, label: "React" },
  { icon: <SiTailwindcss className="text-3xl text-[#ff64d8]" />, label: "Tailwind" },
  { icon: <FaGitAlt className="text-3xl text-[#ff1493]" />, label: "Git" },
  { icon: <SiVite className="text-3xl text-[#ffb1f4]" />, label: "Vite" },
];

const Skills = () => {
  return (
    <>
      <section className="bg-[var(--bg-color)] text-[var(--text-color)] px-6 py-24">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.5em] text-[var(--accent-color)]">capabilities</p>
              <h2 className="text-4xl font-black" style={{ fontFamily: "satoshi-black" }}>
                A design-minded stack for expressive frontends.
              </h2>
              <p className="text-[var(--text-muted)]">
                I craft modern web experiences using React, Tailwind, and cutting-edge tools. As a BSIT student at Cordova Public College,
                I combine academic learning with hands-on practice to build responsive, accessible interfaces that balance aesthetics
                with functionality. Every project is an opportunity to refine my skills and explore new possibilities.
              </p>
              <div className="flex flex-wrap gap-2">
                {["React/Vite", "Tailwind", "Framer Motion", "Accessibility", "DX Tooling"].map((chip) => (
                  <span key={chip} className="px-4 py-2 rounded-full border border-[var(--border-color)] text-xs uppercase tracking-[0.4em] text-[var(--text-subtle)]">
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.04)] p-6">
              <div className="grid grid-cols-3 sm:grid-cols-7 gap-4">
                {iconGrid.map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-2 text-sm text-[var(--text-muted)]">
                    <div className="h-16 w-16 rounded-2xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-2xl">
                      {item.icon}
                    </div>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 auto-rows-fr">
            {skillset.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="rounded-[32px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.03)] p-6 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-subtle)]">skill</p>
                    <p className="text-2xl font-semibold">{skill.name}</p>
                    <p className="text-sm text-[var(--text-muted)]">{skill.detail}</p>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-[rgba(255,255,255,0.08)] flex items-center justify-center text-2xl text-[var(--accent-color)]">
                    {skill.icon}
                  </div>
                </div>
                <div className="h-2 rounded-full bg-[rgba(255,255,255,0.08)]">
                  <div className={`h-full rounded-full bg-gradient-to-r ${skill.accent}`} style={{ width: `${skill.level * 100}%` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-alt)] text-[var(--text-color)] px-6 py-20">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <p className="text-xs uppercase tracking-[0.6em] text-[var(--accent-color)]">services</p>
            <h3 className="text-3xl font-black" style={{ fontFamily: "satoshi-black" }}>
              How collaborations unfold — from symbolism to shipping.
            </h3>
            <p className="text-[var(--text-muted)]">
              From initial concept to polished delivery, I work collaboratively to transform ideas into reality. Whether building
              brand sites, single-page applications, or optimizing existing projects, I focus on creating solutions that are both
              beautiful and functional.
            </p>
          </div>

          <div className="relative border-l border-[var(--border-color)] pl-10 space-y-10">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative rounded-[28px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.03)] p-6"
              >
                <span className="absolute -left-5 top-6 w-6 h-6 rounded-full bg-[var(--primary-color)] shadow-[0_10px_25px_rgba(255,20,147,0.35)]" />
                <div className="flex items-start gap-4">
                  <div className="inline-flex">{service.icon}</div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xl font-semibold">{service.title}</h4>
                      <span className="text-xs uppercase tracking-[0.4em] text-[var(--text-subtle)]">step {idx + 1}</span>
                    </div>
                    <p className="text-[var(--text-muted)] text-sm">{service.description}</p>
                    {service.resume && (
                      <Link
                        to="/resume"
                        className="inline-flex items-center text-[var(--accent-color)] text-sm hover:underline underline-offset-4"
                        style={{ fontFamily: "satoshi-bold" }}
                      >
                        View Resume →
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;
