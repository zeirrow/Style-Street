import { motion, HTMLMotionProps, Variants } from "framer-motion";
import React from "react";

interface SmoothWrapperProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  once?: boolean;
  stagger?: number;
  className?: string;
}

const SmoothWrapper: React.FC<SmoothWrapperProps> = ({
  children,
  duration = 0.8,
  delay = 0,
  once = true,
  stagger = 0.2,
  className = "",
  ...props
}) => {
  const container: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        // 👇 only put stagger/delay here
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once }}
      className={className}
      {...props}
    >
      {React.Children.map(children, (child, i) => (
        <motion.div key={i} variants={item}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SmoothWrapper;
