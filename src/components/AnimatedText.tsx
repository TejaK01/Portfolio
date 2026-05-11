import React from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = "", style }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  // Initialize useScroll targeting the paragraph element with required offset
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  // Split text into characters
  const characters = text.split("");

  return (
    <p ref={containerRef} className={className} style={style}>
      {characters.map((char, index) => (
        <Character
          key={index}
          char={char}
          index={index}
          total={characters.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
};

// Also we need to import useRef because we used it but let's double check if it's imported
import { useRef } from "react";

interface CharacterProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const Character: React.FC<CharacterProps> = ({ char, index, total, progress }) => {
  // Stagger each character's activation point based on its relative position in the text.
  // Overlap the fade window slightly (0.15 width) for smooth readability.
  const start = index / total;
  const end = Math.min(1, start + 0.15);

  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block whitespace-pre select-none">
      {/* Invisible placeholder to preserve layout and spacing */}
      <span className="opacity-0">{char}</span>
      {/* Absolute positioned animated span */}
      <motion.span style={{ opacity }} className="absolute inset-0 select-none">
        {char}
      </motion.span>
    </span>
  );
};
