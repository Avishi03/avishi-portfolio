"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Eye } from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import ProjectVisual from "./ProjectVisual";
import TiltCard from "./TiltCard";
import ProjectModal from "./ProjectModal";
import { projects, personal, Project } from "@/lib/data";
import { renderInline } from "@/lib/utils";

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="work" className="py-24">
      <div className="container-x">
        <Reveal><SectionHead num="03." title="selected work" /></Reveal>
        <div className="flex flex-col gap-20">
          {projects.map((p, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={p.title}>
                <div className={`grid md:gap-10 gap-6 items-center ${reversed ? "md:grid-cols-[1fr_1.2fr]" : "md:grid-cols-[1.2fr_1fr]"}`}>
                  <motion.div
                    className={`relative cursor-pointer group ${reversed ? "md:order-2" : ""}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                    onClick={() => setOpen(p)}
                  >
                    <TiltCard>
                      <ProjectVisual type={p.visualType} icon={p.pillIcon} label={p.pillLabel} />
                    </TiltCard>
                    {/* Preview overlay on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-bg/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <div className="flex items-center gap-2 font-mono text-sm text-accent bg-bg-2 px-4 py-2 rounded-full border border-accent">
                        <Eye size={14} /> preview
                      </div>
                    </div>
                  </motion.div>

                  <div className={reversed ? "md:order-1 md:text-right" : ""}>
                    <div className="font-mono text-accent text-[13px] mb-2">{p.tag}</div>
                    <h3
                      className="text-[26px] font-bold mb-4 tracking-[-0.01em] cursor-pointer hover:text-accent transition-colors"
                      onClick={() => setOpen(p)}
                    >
                      {p.title}
                    </h3>
                    <div className="bg-bg-2 border border-border p-5 rounded-xl text-text-dim text-[15px] mb-4 hover:border-border-hover transition-colors" dangerouslySetInnerHTML={{ __html: renderInline(p.description) }} />
                    <div className={`flex flex-wrap gap-3 mb-4 font-mono text-xs text-text-dim ${reversed ? "md:justify-end" : ""}`}>
                      {p.tech.map((t) => (<span key={t}>{t}</span>))}
                    </div>
                    <div className={`flex gap-4 items-center ${reversed ? "md:justify-end" : ""}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setOpen(p)}
                        className="flex items-center gap-2 text-accent hover:text-text font-mono text-sm transition-colors"
                      >
                        <Eye size={16} /> preview
                      </motion.button>
                      <motion.a whileHover={{ scale: 1.15, rotate: -8 }} whileTap={{ scale: 0.9 }} href={p.github} target="_blank" rel="noopener noreferrer" className="text-text hover:text-accent transition-colors" aria-label="GitHub"><Github size={22} /></motion.a>
                      {p.live && (
                        <motion.a whileHover={{ scale: 1.15, rotate: 8 }} whileTap={{ scale: 0.9 }} href={p.live} target="_blank" rel="noopener noreferrer" className="text-text hover:text-accent transition-colors" aria-label="Live"><ExternalLink size={22} /></motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="text-center mt-16">
          <motion.a href={personal.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            view all projects on github →
          </motion.a>
        </div>
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
