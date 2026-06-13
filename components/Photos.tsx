"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { photos } from "@/lib/data";

export default function Photos() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="photos" className="py-24">
      <div className="container-x">
        <Reveal>
          <SectionHead num="06." title="moments" />
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((p, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-bg-2 cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="font-mono text-xs text-text">{p.caption}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {active !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-md flex items-center justify-center p-6 cursor-zoom-out"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-bg-2 border border-border text-text hover:border-accent hover:text-accent transition-colors"
              >
                <X size={18} />
              </button>
              <motion.img
                key={active}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                src={photos[active].src}
                alt={photos[active].caption}
                className="max-w-[90vw] max-h-[85vh] rounded-xl object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-sm text-text-dim bg-bg-2/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
                {photos[active].caption}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
