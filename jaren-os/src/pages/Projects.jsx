import React from "react";
import { motion } from "framer-motion";
import ecBookstoreImg from "../assets/e-commerce.jpg";
import flowerShopImg from "../assets/react.png";

const projects = [
  {
    title: "E-Commerce Web App",
    description:
      "A full-featured online store built with React, featuring dynamic product catalogs, real-time search and filtering, shopping cart functionality, and seamless API integration. This project demonstrates modern e-commerce patterns with responsive design, smooth animations, and an intuitive user experience that makes browsing and purchasing feel effortless.",
    image: ecBookstoreImg,
    link: "https://github.com/Jarenex/Project-1",
    tags: ["React", "API", "Tailwind"],
    role: "Designer & Frontend",
  },
  {
    title: "Profile Page",
    description:
      "A modern, interactive profile page showcasing personal information with dynamic animations and responsive layouts. Built as one of my first React projects, it features clean typography, smooth transitions, and a modular component structure. Perfect for portfolios, team pages, or any application requiring elegant user identity presentation.",
    image: flowerShopImg,
    link: "https://github.com/Jarenex/FirstReact",
    tags: ["React", "Tailwind"],
    role: "Prototype",
  },
];

const Projects = () => {
  return (
    <section className="bg-[var(--bg-color)] text-[var(--text-color)] px-6 py-24">
      <div className="max-w-6xl mx-auto space-y-14">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.6em] text-[var(--accent-color)]">selected work</p>
            <h2 className="text-4xl font-black" style={{ fontFamily: "satoshi-black" }}>
              Interfaces for brands, schools, and culture.
            </h2>
            <p className="text-[var(--text-muted)]">
              Every engagement gets a unique aesthetic direction, custom components, and a fully responsive build. Below are
              favorites spanning commerce, Cordova Public College coursework, and playful experiments that grew out of my BSIT journey.
            </p>
          </div>
          <div className="rounded-[32px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.04)] p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-subtle)]">project stack</p>
            <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-[var(--text-muted)]">
              {["React + Vite", "REST APIs", "Tailwind systems", "Framer Motion", "GitHub flow", "Accessibility"].map((item) => (
                <span key={item} className="rounded-2xl border border-[var(--border-color)] px-4 py-2 text-center">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => {
            const isEven = index % 2 === 1;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="grid lg:grid-cols-2 gap-10 items-center rounded-[36px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.04)] p-6 lg:p-12"
              >
                <div className={`space-y-4 ${isEven ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[var(--accent-color)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-color)] animate-pulse" /> {project.role}
                  </div>
                  <h3 className="text-3xl font-bold">{project.title}</h3>
                  <p className="text-[var(--text-muted)]">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-[var(--border-color)] px-3 py-1 text-xs uppercase tracking-wide text-[var(--text-muted)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-[var(--accent-color)] hover:underline underline-offset-4"
                    style={{ fontFamily: "satoshi-bold" }}
                  >
                    View project →
                  </a>
                </div>
                <div className={`rounded-[28px] overflow-hidden border border-[var(--border-color)] shadow-[0_30px_70px_rgba(0,0,0,0.5)] ${isEven ? "lg:order-1" : ""}`}>
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
