"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { personal } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="text-center py-32">
      <div className="container-x">
        <Reveal>
          <div className="font-mono text-accent text-sm mb-4">06. what&apos;s next?</div>
          <h2 className="text-[clamp(48px,7vw,80px)] font-bold tracking-[-0.03em] mb-6">
            let&apos;s{" "}
            <motion.span
              className="font-serif italic font-normal text-accent inline-block glow-text"
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              build
            </motion.span>{" "}
            something.
          </h2>
          <p className="text-text-dim text-[17px] max-w-[520px] mx-auto mb-10">
            I&apos;m currently open to backend, ML, and research roles for 2026–27. Whether you have a question, an opportunity, or just want to say hi — my inbox is open.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={`mailto:${personal.email}`} className="btn btn-primary">say hello →</motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={personal.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">github</motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">linkedin</motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
