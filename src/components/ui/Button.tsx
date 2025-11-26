"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "onDrag"> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}) => {
  const baseClasses =
    "font-semibold rounded-lg transition-all duration-300 inline-flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    primary: "bg-gold-gradient text-black hover:shadow-gold-lg",
    outline:
      "border-2 border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-black hover:shadow-gold",
    ghost:
      "bg-transparent text-white border border-white/20 hover:bg-gold-primary hover:text-black hover:border-gold-primary",
  };

  const sizeClasses = {
    sm: "py-2 px-4 text-sm",
    md: "py-4 px-8 text-base",
    lg: "py-6 px-12 text-lg",
  };

  return (
    <motion.button
      whileHover={{ scale: variant === "primary" ? 1.05 : 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
