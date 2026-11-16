import { Sparkle } from 'lucide-react';
interface SparkleIconProps {
  size?: number;
  className?: string;
}

function SparkleIcon({ size = 16, className = '' }: SparkleIconProps) {
  return (
    <Sparkle
      size={size}
      fill="currentColor"
      strokeWidth={1}
      className={`inline-block shrink-0 ${className}`}
    />
  );
}

export default SparkleIcon;