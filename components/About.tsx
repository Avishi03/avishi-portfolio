"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container-x">
        <Reveal>
          <SectionHead num="01." title="about me" />
          <div className="grid md:grid-cols-[1fr_auto] gap-10 items-start">
            <div className="space-y-4 order-2 md:order-1">
              <p className="text-text-dim text-base">
                Hey, I&apos;m <strong className="text-text font-semibold">Avishi</strong> — an undergrad at <strong className="text-text font-semibold">IIIT Dharwad</strong> studying Data Science & AI. I&apos;m fascinated by the systems behind intelligent applications: how requests flow through async pipelines, how models actually scale in production, and how clean architecture makes complex things feel simple.
              </p>
              <p className="text-text-dim text-base">
                My focus is at the intersection of <strong className="text-text font-semibold">backend engineering and machine learning</strong> — I&apos;ve built FastAPI services routing requests to ML models in production at <strong className="text-text font-semibold">Vocab.ai</strong>, engineered an end-to-end <strong className="text-text font-semibold">voice OTP authentication pipeline</strong> with custom-trained speaker verification (94% accuracy), and most recently I&apos;m at <strong className="text-text font-semibold">IIT Madras</strong> implementing BERT and GPT from scratch.
              </p>
              <p className="text-text-dim text-base">
                Outside of code: I lead the <strong className="text-text font-semibold">Entrepreneurship Cell</strong> at IIIT Dharwad (team of 40), placed <strong className="text-text font-semibold">2nd Runner-Up nationally</strong> at the Economic Times GenAI Hackathon 2026, and have solved 500+ DSA problems. I dance, play basketball at the Inter-IIIT level, and occasionally lose at table tennis.
              </p>
            </div>

            {/* Small photo card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -4, rotate: 2 }}
              className="relative group order-1 md:order-2 mx-auto md:mx-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/avatar.jpg"
                alt="Avishi Agrawal"
                className="w-48 h-48 object-cover rounded-2xl border-2 border-border group-hover:border-accent transition-colors shadow-lg"
              />
              <div className="absolute -top-2 -right-2 bg-accent text-bg font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-lg">
                hi 👋
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
