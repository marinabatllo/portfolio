"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function DnaDataAnimation() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Generate more base pairs for a longer strand
  const pairs = Array.from({ length: 15 }, (_, i) => i);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-full h-full flex flex-col justify-between py-4">
        {pairs.map((i) => (
          <BasePair key={i} index={i} total={pairs.length} />
        ))}
      </div>
    </div>
  );
}

function BasePair({ index, total }: { index: number; total: number }) {
  return (
    <div className="relative w-full h-12 flex items-center justify-center">
      {/* Connecting Line (Hydrogen Bond) */}
      <motion.div
        className="absolute h-[2px] bg-gradient-to-r from-blue-300/40 to-indigo-300/40"
        animate={{
          width: ["0%", "80%", "0%"],
          opacity: [0.1, 0.4, 0.1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
      />

      {/* Strand 1: Biological (Circle/Organic) */}
      <motion.div
        className="absolute w-4 h-4 rounded-full bg-blue-500/80 shadow-lg shadow-blue-500/20 z-10 backdrop-blur-sm flex items-center justify-center"
        animate={{
          x: [-80, 80, -80], // Wider swing
          scale: [1, 0.7, 1],
          opacity: [0.9, 0.4, 0.9],
          zIndex: [10, 0, 10],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
      >
        <span className="text-[8px] text-white font-mono font-bold">
          {index % 2 === 0 ? "0" : "1"}
        </span>
      </motion.div>

      {/* Strand 2: Data (Square/Digital) */}
      <motion.div
        className="absolute w-4 h-4 bg-indigo-600/80 shadow-lg shadow-indigo-600/20 flex items-center justify-center z-10 backdrop-blur-sm"
        animate={{
          x: [80, -80, 80], // Wider swing
          scale: [0.7, 1, 0.7],
          opacity: [0.4, 0.9, 0.4],
          zIndex: [0, 10, 0],
          borderRadius: ["4px", "50%", "4px"],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
      >
        <span className="text-[8px] text-white font-mono font-bold">
          {index % 2 === 0 ? "1" : "0"}
        </span>
      </motion.div>
    </div>
  );
}
