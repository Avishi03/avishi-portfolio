import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { personal } from "@/lib/data";

export function RailLeft() {
  return (
    <aside className="rail left-[30px]">
      <a href={personal.github} target="_blank" rel="noopener noreferrer" title="GitHub" className="text-text-dim hover:text-accent hover:-translate-y-1 transition-all mb-4"><Github size={20} /></a>
      <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" className="text-text-dim hover:text-accent hover:-translate-y-1 transition-all mb-4"><Linkedin size={20} /></a>
      <a href={`mailto:${personal.email}`} title="Email" className="text-text-dim hover:text-accent hover:-translate-y-1 transition-all mb-4"><Mail size={20} /></a>
      <a href={personal.leetcode} target="_blank" rel="noopener noreferrer" title="LeetCode" className="text-text-dim hover:text-accent hover:-translate-y-1 transition-all mb-4"><Code2 size={20} /></a>
    </aside>
  );
}

export function RailRight() {
  return (
    <aside className="rail right-[30px] text-text-dim font-mono text-xs" style={{ writingMode: "vertical-rl" as const, letterSpacing: "0.2em" }}>
      <a href={`mailto:${personal.email}`} className="hover:text-accent transition-colors">{personal.email}</a>
    </aside>
  );
}
