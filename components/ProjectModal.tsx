"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";
import { Project } from "@/lib/data";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-[85vh] bg-bg-2 border border-border rounded-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-bg-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-accent">{project.tag}</span>
                <span className="text-text-mute">·</span>
                <h3 className="text-text font-semibold truncate">{project.title}</h3>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-md border border-border hover:border-accent hover:text-accent text-text-dim transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center rounded-md border border-border hover:border-accent hover:text-accent text-text-dim transition-colors"
                    aria-label="Open live"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="w-9 h-9 flex items-center justify-center rounded-md border border-border hover:border-accent hover:text-accent text-text-dim transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-hidden bg-bg-3">
              {project.live ? (
                <iframe
                  src={project.live}
                  title={project.title}
                  className="w-full h-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 gap-3">
                  <div className="text-5xl mb-2">{project.pillIcon}</div>
                  <h4 className="text-xl font-semibold text-text">No live demo</h4>
                  <p className="text-text-dim max-w-md">
                    This project doesn&apos;t have a hosted preview. Check the source on GitHub.
                  </p>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-4"
                  >
                    <Github size={16} /> open repo
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
