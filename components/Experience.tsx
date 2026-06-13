"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { experiences } from "@/lib/data";
import { renderInline } from "@/lib/utils";

export default function Experience() {
  const [active, setActive] = useState(experiences[0].id);
  const current = experiences.find((e) => e.id === active)!;

  return (
    <section id="experience" className="py-24">
      <div className="container-x">
        <Reveal>
          <SectionHead num="02." title="where i've worked" />
          <div className="grid md:grid-cols-[200px_1fr] gap-10">
            <div className="flex md:flex-col overflow-x-auto md:border-l border-b md:border-b-0 border-border">
              {experiences.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setActive(e.id)}
                  className={`relative font-mono text-[13px] px-5 py-3.5 text-left whitespace-nowrap transition-all ${
                    active === e.id ? "text-accent bg-accent/5" : "text-text-dim hover:text-text hover:bg-bg-2"
                  }`}
                >
                  {active === e.id && (
                    <motion.span
                      layoutId="exp-indicator"
                      className="absolute md:left-[-1px] md:top-0 md:bottom-0 md:w-0.5 left-0 right-0 bottom-[-1px] h-0.5 md:h-auto bg-accent"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {e.company}
                </button>
              ))}
            </div>
            <div className="min-h-[280px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-[22px] font-semibold mb-1">
                    {current.role} <span className="text-accent">@ {current.company}</span>
                  </h3>
                  <div className="font-mono text-text-mute text-[13px] mb-6">{current.period}</div>
                  <ul className="space-y-2">
                    {current.bullets.map((b, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="text-text-dim pl-7 relative text-[15px]"
                        dangerouslySetInnerHTML={{
                          __html: `<span style="position:absolute;left:0;top:0;color:rgb(var(--accent))">▸</span>${renderInline(b)}`,
                        }}
                      />
                    ))}
                  </ul>
                  <div className="mt-5 font-mono text-xs text-text-mute">
                    <span className="text-accent">STACK:</span> {current.stack}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
