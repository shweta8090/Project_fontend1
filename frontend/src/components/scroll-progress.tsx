"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="bg-fuchsia-600 origin-left h-1 fixed top-0 left-0 right-0 z-50"
    />
  );
}
