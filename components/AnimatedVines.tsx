"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./AnimatedVines.module.scss";

interface SnowflakeProps {
  left: string;
  size: number;
  duration: number;
  delay: number;
}

const Snowflake = ({ left, size, duration, delay }: SnowflakeProps) => {
  // Snowflake SVG path - 6-pointed crystal
  const snowflakePath = (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M12 2L12 22M12 2L8 6M12 2L16 6M12 22L8 18M12 22L16 18M2 12L22 12M2 12L6 8M2 12L6 16M22 12L18 8M22 12L18 16M6 6L18 18M6 6L4 4M6 6L8 4M18 18L20 20M18 18L16 20M18 6L6 18M18 6L20 4M18 6L16 4M6 18L4 20M6 18L8 20'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );

  return (
    <motion.div
      className={styles.snowflake}
      style={{
        left,
        fontSize: `${size}px`,
      }}
      initial={{ y: -20, opacity: 0 }}
      animate={{
        y: "110vh",
        x: [0, 20, -20, 0],
        rotate: [0, 360],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {snowflakePath}
    </motion.div>
  );
};

export default function AnimatedVines() {
  const [snowflakes, setSnowflakes] = useState<
    Array<{
      id: number;
      left: string;
      size: number;
      duration: number;
      delay: number;
    }>
  >([]);

  // Generate snowflakes only on client side to avoid hydration mismatch
  useEffect(() => {
    const flakes = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 20 + 15, // 15-35px
      duration: Math.random() * 10 + 10, // 10-20s
      delay: Math.random() * 5, // 0-5s
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className={styles.animatedSnow}>
      {snowflakes.map((flake) => (
        <Snowflake
          key={flake.id}
          left={flake.left}
          size={flake.size}
          duration={flake.duration}
          delay={flake.delay}
        />
      ))}
    </div>
  );
}
