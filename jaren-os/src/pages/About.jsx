import React from "react";
import myImg from "../assets/acedo.jpg";
import { motion } from "framer-motion";

const pillars = [
  {
    title: "Human friendly",
    desc: "I design interfaces that feel intuitive and welcoming, prioritizing user comfort and accessibility. Every interaction is crafted to reduce cognitive load and create moments of delight.",
  },
  {
    title: "Systems thinker",
    desc: "I build scalable component libraries and design systems that maintain consistency while allowing flexibility. Reusable patterns that adapt across projects without losing their core identity.",
  },
  {
    title: "Detail obsessed",
    desc: "I polish every pixel, animation curve, and spacing relationship. The subtle details—hover states, loading transitions, error messages—are what transform good interfaces into memorable experiences.",
  },
];

const About = () => {
  return (
    <section className="bg-gradient-to-b from-[var(--bg-alt)] to-[#12041b] text-[var(--text-color)] px-6 py-24">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-14">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[36px] border border-[var(--border-color)] bg-[rgba(255,255,255,0.04)] p-6 shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
          >
            <div className="relative rounded-[28px] overflow-hidden border border-[var(--border-color)]">
              <img src={myImg} alt="Jaren Lei" className="w-full h-[26rem] object-cover" />
              <div className="absolute top-5 right-5 bg-[rgba(0,0,0,0.55)] border border-[rgba(255,255,255,0.2)] rounded-full px-5 py-2 text-xs uppercase tracking-[0.4em]">
                Cebu · PH
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {[
                { label: "Currently exploring", value: "Advanced motion & Next.js" },
                { label: "Most used", value: "React, Figma, HTML, Next.js " },
                { label: "Backed by", value: "2+ years of practice and still learning right now" },
                { label: "Love language", value: " Secret?" },
              ].map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.03)] p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-subtle)]">{fact.label}</p>
                  <p className="text-base font-semibold mt-1">{fact.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.5em] text-[var(--accent-color)]">about</p>
            <h2 className="text-4xl font-black" style={{ fontFamily: "satoshi-black" }}>
              Hi, I’m Jaren Lei.
            </h2>
            <p className="text-[var(--text-muted)] leading-relaxed">
              I obsess over how typography, rhythm, and interactive cues make people feel. As a BSIT student at Cordova Public
              College, I translate campus learnings and research work into narrative arcs that end with polished React experiences
              ready for stakeholders or the public web.
            </p>
            <p className="text-[var(--text-muted)] leading-relaxed">
              When I’m not prototyping, I listen to synth-heavy playlists, play competitive games, and sketch UI ideas inspired
              by film and fashion palettes.
            </p>
          </div>

          <div className="grid gap-4">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-3xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.03)] p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.4em] text-[var(--accent-color)]">{pillar.title}</p>
                  <span className="text-[var(--text-subtle)] text-xs">pillar</span>
                </div>
                <p className="text-[var(--text-muted)]">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
