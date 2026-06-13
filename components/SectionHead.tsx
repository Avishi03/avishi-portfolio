"use client";

import { motion } from "framer-motion";

export default function SectionHead({ num, title }: { num: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span className="font-mono text-accent text-lg">{num}</span>
      <h2 className="text-[36px] font-bold tracking-[-0.02em]">{title}</h2>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex-1 h-px bg-gradient-to-r from-border to-transparent ml-4 origin-left"
      />
    </div>
  );
}
