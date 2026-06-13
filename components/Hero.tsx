"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] },
});

const letters = "avishi agrawal".split("");

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-32 pb-20 relative">
      <div className="container-x relative z-10">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <div>
            <motion.div {...fadeUp(0.1)} className="font-mono text-accent text-sm mb-6 flex items-center gap-2">
              <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }}>$</motion.span>
              whoami
            </motion.div>

            <h1 className="text-[clamp(48px,8vw,96px)] font-extrabold tracking-[-0.04em] leading-none mb-4">
              {letters.map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.04, ease: [0.2, 0.8, 0.2, 1] }}
                  className={`inline-block ${i >= 7 ? "font-serif italic font-normal text-accent glow-text" : ""}`}
                  style={{ transformOrigin: "bottom" }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </h1>

            <motion.h2 {...fadeUp(0.9)} className="text-[clamp(28px,5vw,52px)] text-text-dim font-semibold tracking-[-0.02em] leading-tight mb-8 max-w-[800px]">
              building scalable backend & ML systems.
            </motion.h2>

            <motion.p {...fadeUp(1.0)} className="text-text-dim text-[17px] max-w-[560px] mb-10">
              <strong className="text-text font-semibold">B.Tech Data Science & AI</strong> at IIIT Dharwad (CGPA 9.52). Currently a{" "}
              <strong className="text-text font-semibold">Summer Research Intern at IIT Madras</strong> working on transformer architectures. Production experience shipping{" "}
              <strong className="text-text font-semibold">FastAPI microservices on AWS</strong> and ML inference pipelines.
            </motion.p>

            <motion.div {...fadeUp(1.1)} className="flex gap-4 flex-wrap">
              <motion.a
                href="#work"
                className="btn btn-primary group"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                view work
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#contact"
                className="btn btn-ghost"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                get in touch
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="bg-bg-2 border border-border rounded-xl overflow-hidden font-mono text-[13px] shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
          >
            <div className="bg-bg-3 px-4 py-3 flex items-center gap-2 border-b border-border">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
              <span className="ml-3 text-text-mute text-xs">~/avishi · zsh</span>
            </div>
            <div className="p-5 space-y-1">
              <div><span className="text-accent">$</span> cat profile.json</div>
              <div>{"{"}</div>
              <div>&nbsp;&nbsp;<span className="text-accent-2">&quot;name&quot;</span>: <span className="text-accent-3">&quot;Avishi Agrawal&quot;</span>,</div>
              <div>&nbsp;&nbsp;<span className="text-accent-2">&quot;role&quot;</span>: <span className="text-accent-3">&quot;Backend / ML Engineer&quot;</span>,</div>
              <div>&nbsp;&nbsp;<span className="text-accent-2">&quot;school&quot;</span>: <span className="text-accent-3">&quot;IIIT Dharwad&quot;</span>,</div>
              <div>&nbsp;&nbsp;<span className="text-accent-2">&quot;cgpa&quot;</span>: <span className="text-warn">9.52</span>,</div>
              <div>&nbsp;&nbsp;<span className="text-accent-2">&quot;research&quot;</span>: <span className="text-accent-3">&quot;IIT Madras&quot;</span>,</div>
              <div>&nbsp;&nbsp;<span className="text-accent-2">&quot;stack&quot;</span>: [<span className="text-accent-3">&quot;FastAPI&quot;</span>, <span className="text-accent-3">&quot;PyTorch&quot;</span>, <span className="text-accent-3">&quot;AWS&quot;</span>],</div>
              <div>&nbsp;&nbsp;<span className="text-accent-2">&quot;interests&quot;</span>: [<span className="text-accent-3">&quot;backend&quot;</span>, <span className="text-accent-3">&quot;ML&quot;</span>, <span className="text-accent-3">&quot;DL&quot;</span>, <span className="text-accent-3">&quot;MLOps&quot;</span>],</div>
              <div>&nbsp;&nbsp;<span className="text-accent-2">&quot;status&quot;</span>: <span className="text-accent-3">&quot;open to opportunities&quot;</span></div>
              <div>{"}"}</div>
              <div><span className="text-accent">$</span> <span className="inline-block w-2 h-3.5 bg-accent align-middle animate-blink" /></div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-mute"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-px h-8 bg-text-mute" />
        </motion.div>
      </div>
    </section>
  );
}
