"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/lib/data";

const socials = [
  { icon: Github, href: personal.github, label: "GitHub" },
  { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center text-text-mute text-[13px] font-mono">
      <div className="flex gap-6 justify-center mb-4">
        {socials.map(({ icon: Icon, href, label }) => (
          <motion.a
            key={label}
            whileHover={{ y: -4, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center border border-border rounded-full hover:border-accent hover:text-accent transition-colors"
            aria-label={label}
          >
            <Icon size={18} />
          </motion.a>
        ))}
      </div>
      <div>designed & built by <a href={`mailto:${personal.email}`} className="text-text-dim hover:text-accent">avishi agrawal</a> · 2026</div>
    </footer>
  );
}
