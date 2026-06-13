"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <div className="container-x">
        <Reveal>
          <SectionHead num="05." title="milestones" />
        </Reveal>
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-bg-2 border border-border rounded-xl p-7 overflow-hidden hover:border-border-hover transition-colors"
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            >
              <span className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-transparent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />
              <motion.div
                className="text-2xl mb-4"
                whileHover={{ rotate: [0, -15, 15, -10, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                {a.icon}
              </motion.div>
              <span className="block font-mono text-[11px] text-accent mb-2">{a.tag}</span>
              <h4 className="text-base font-semibold mb-2">{a.title}</h4>
              <p className="text-text-dim text-sm">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
