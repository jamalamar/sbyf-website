'use client';

import { CSSProperties, ReactElement, useEffect, useState } from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

export interface SparklesTextProps {
  as?: ReactElement;
  className?: string;
  text: string;
  sparklesCount?: number;
  colors?: {
    first: string;
    second: string;
  };
}

export default function SparklesText({
  text,
  colors = { first: "#9E7AFF", second: "#FE8BBB" },
  className,
  sparklesCount = 10,
  ...props
}: SparklesTextProps) {
  const [sparkles, setSparkles] = useState<Array<{ id: string; x: string; y: string; color: string; delay: number; duration: number }>>([]);

  useEffect(() => {
    const generateSparkle = () => {
      return {
        id: `${Date.now()}-${Math.random()}`,
        x: `${Math.random() * 100}%`,
        y: `${Math.random() * 100}%`,
        color: Math.random() > 0.5 ? colors.first : colors.second,
        delay: Math.random() * 2,
        duration: Math.random() * 2 + 1,
      };
    };

    const interval = setInterval(() => {
      setSparkles((currentSparkles) => {
        const now = Date.now();
        const newSparkles = currentSparkles.filter(
          (sparkle) => Number(sparkle.id.split("-")[0]) > now - 3000,
        );
        if (newSparkles.length < sparklesCount) {
          newSparkles.push(generateSparkle());
        }
        return newSparkles;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [colors.first, colors.second, sparklesCount]);

  return (
    <div
      className={cn("relative inline-block", className)}
      {...props}
      style={
        {
          "--sparkles-first-color": `${colors.first}`,
          "--sparkles-second-color": `${colors.second}`,
        } as CSSProperties
      }
    >
      <span className="relative z-10 font-bold">
        {text}
      </span>
      <div className="absolute inset-0">
        {sparkles.map((sparkle) => (
          <motion.svg
            key={sparkle.id}
            className="absolute h-4 w-4"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: sparkle.duration,
              delay: sparkle.delay,
              ease: "easeInOut",
            }}
            style={{
              left: sparkle.x,
              top: sparkle.y,
              color: sparkle.color,
            }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
          </motion.svg>
        ))}
      </div>
    </div>
  );
}