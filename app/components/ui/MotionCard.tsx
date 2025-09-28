'use client';

import React, { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function MotionCard({ children, className = "" }: Props) {
  return (
    <motion.div
      className={`motion-card relative ${className}`}
      whileHover={{ 
        scale: 1.03,
        transition: {
          duration: 0.2,
          ease: "easeOut"
        }
      }}
      whileTap={{ 
        scale: 0.98,
        transition: {
          duration: 0.1,
          ease: "easeIn"
        }
      }}
      initial={{ scale: 1 }}
      style={{ 
        transformOrigin: "center center",
        willChange: "transform",
      }}
    >
      {children}
    </motion.div>
  );
}