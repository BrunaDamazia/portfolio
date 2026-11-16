import React from 'react';

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

function Tag({ children, className = '' }: TagProps) {
  return (
    <span className={`border border-black bg-[#F5F5F0] text-black px-2 py-1 font-mono text-[11px] sm:text-xs uppercase tracking-wider inline-block ${className}`}>
      {children}
    </span>
  );
}

export default Tag;