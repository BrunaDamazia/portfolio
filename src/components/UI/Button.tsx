import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'outlined' | 'filled';
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  onClick?: () => void;
}

function Button({ 
  children, 
  variant = 'outlined', 
  iconLeft, 
  iconRight, 
  href, 
  className = '' 
}: ButtonProps) {
  
  const baseStyles = "font-mono text-xs uppercase font-bold tracking-wider px-5 py-2.5 inline-flex items-center justify-center gap-2 border border-black transition-colors";
  

  const variantStyles = variant === 'filled'
    ? "bg-black text-white hover:bg-neutral-800"
    : "bg-white text-black hover:bg-neutral-100";

  const finalClasses = `${baseStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={finalClasses}>
        {iconLeft}
        <span>{children}</span>
        {iconRight}
      </a>
    );
  }

  return (
    <button className={finalClasses}>
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </button>
  );
}

export default Button;