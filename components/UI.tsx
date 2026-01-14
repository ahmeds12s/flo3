
import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-semibold transition-all focus:outline-none disabled:opacity-50";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-600/20",
    secondary: "bg-slate-800 text-white hover:bg-slate-700",
    outline: "border-2 border-slate-700 text-slate-200 hover:border-indigo-500 hover:text-indigo-400",
    ghost: "text-slate-400 hover:text-white hover:bg-white/5"
  };
  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`glass rounded-2xl p-6 hover:border-white/20 transition-all ${className}`}>
    {children}
  </div>
);

export const Badge: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = 'indigo' }) => (
  <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-${color}-500/10 text-${color}-400 border border-${color}-500/20`}>
    {children}
  </span>
);

export const SectionHeading: React.FC<{ title: string; subtitle?: string; centered?: boolean }> = ({ 
  title, 
  subtitle, 
  centered = false 
}) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    {subtitle && <p className="text-indigo-400 font-bold tracking-widest text-sm uppercase mb-3">{subtitle}</p>}
    <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
      {title}
    </h2>
  </div>
);
