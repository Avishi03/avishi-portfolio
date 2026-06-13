"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    let raf = 0;
    const handle = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
        setActive(true);
      });
    };
    const leave = () => setActive(false);
    window.addEventListener("mousemove", handle);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", handle);
      window.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <motion.div
      className="cursor-glow"
      animate={{ x: pos.x, y: pos.y, opacity: active ? 1 : 0 }}
      transition={{ x: { type: "spring", stiffness: 80, damping: 20 }, y: { type: "spring", stiffness: 80, damping: 20 } }}
    />
  );
}
