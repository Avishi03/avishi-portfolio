"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container-x">
        <Reveal>
          <SectionHead num="04." title="tech stack" />
        </Reveal>
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          {skillGroups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: gi * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -6 }}
              className="bg-bg-2 border border-border rounded-xl p-6 hover:border-accent transition-colors"
            >
              <h4 className="font-mono text-accent text-xs uppercase tracking-[0.1em] mb-4 flex items-center gap-2">
                <span>{g.icon}</span> {g.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {g.tags.map((t, ti) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gi * 0.08 + ti * 0.03 }}
                    whileHover={{ scale: 1.08 }}
                    className="skill-tag inline-block"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
