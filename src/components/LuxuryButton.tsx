import React from 'react';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';

interface LuxuryButtonProps {
  onClick?: () => void;
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  icon?: React.ReactNode;
  showArrow?: boolean;
  className?: string;
  id?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidthMobile?: boolean;
  disabled?: boolean;
}

export const LuxuryButton: React.FC<LuxuryButtonProps> = ({
  onClick,
  children = 'Book Your Date',
  variant = 'primary',
  size = 'md',
  icon = <Calendar className="w-4 h-4 text-black" />,
  showArrow = true,
  className = '',
  id,
  type = 'button',
  fullWidthMobile = true,
  disabled = false,
}) => {
  // Size configurations
  const sizeStyles = {
    sm: 'px-4 py-2 text-[11px] gap-2 font-semibold',
    md: 'px-5 py-2.5 text-xs gap-2.5 font-semibold tracking-[0.14em]',
    lg: 'px-7 py-3.5 text-xs sm:text-sm gap-3 font-bold tracking-[0.18em]',
    hero: 'px-8 sm:px-10 py-4 sm:py-4.5 text-xs sm:text-sm gap-3 font-bold tracking-[0.2em]',
  };

  // Base styling with interactive micro-animations and sheen
  const baseClasses = `
    relative group inline-flex items-center justify-center
    rounded-full uppercase transition-all duration-300
    cursor-pointer overflow-hidden select-none active:scale-[0.97]
    focus:outline-none focus:ring-2 focus:ring-[#dfb76c]/50
    ${fullWidthMobile ? 'w-full sm:w-auto' : ''}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
  `;

  if (variant === 'primary') {
    return (
      <button
        id={id}
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`
          ${baseClasses}
          ${sizeStyles[size]}
          text-[#0a0a0d] bg-gradient-to-r from-[#fdf0cd] via-[#dfb76c] to-[#c59844]
          border border-[#fff2d6]/50
          shadow-[0_4px_20px_rgba(223,183,108,0.3)]
          hover:shadow-[0_8px_30px_rgba(223,183,108,0.55)]
          hover:brightness-105
          ${className}
        `}
      >
        {/* Shimmer light reflection sweep */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

        {/* Ambient subtle glow ring */}
        <span className="absolute inset-0 rounded-full ring-1 ring-white/30 pointer-events-none" />

        {/* Icon */}
        {icon && <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">{icon}</span>}

        {/* Label Text */}
        <span className="relative z-10 whitespace-nowrap drop-shadow-sm font-bold">
          {children}
        </span>

        {/* Arrow with forward glide on hover */}
        {showArrow && (
          <ArrowRight className="w-3.5 h-3.5 text-black shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </button>
    );
  }

  if (variant === 'secondary' || variant === 'outline') {
    return (
      <button
        id={id}
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`
          ${baseClasses}
          ${sizeStyles[size]}
          text-zinc-200 bg-[#0e0e14]/90 hover:bg-[#15151f]
          border border-zinc-700 hover:border-[#dfb76c]/80
          hover:text-[#dfb76c]
          backdrop-blur-md
          shadow-lg shadow-black/40
          ${className}
        `}
      >
        {/* Shimmer sweep */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

        {icon && <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">{icon}</span>}
        <span className="relative z-10 whitespace-nowrap">{children}</span>
        {showArrow && (
          <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </button>
    );
  }

  // Glass variant
  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${sizeStyles[size]}
        text-white bg-black/40 hover:bg-black/70
        border border-white/15 hover:border-[#dfb76c]/60
        backdrop-blur-lg
        shadow-xl
        ${className}
      `}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      {showArrow && (
        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
};
